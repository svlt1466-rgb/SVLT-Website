// ============================================
// SVLT REST API PRACTICE LAB
// JavaScript + Browser localStorage Mock API
// ============================================

const API_BASE = "/api/students";
const STORAGE_KEY = "svlt_student_api_lab_v1";

const $ = (id) => document.getElementById(id);

// ============================================
// 1. LOCAL STORAGE
// ============================================

function readStudents() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function generateStudentId(students) {
  const highest = students.reduce((max, student) => {
    const number = Number(String(student.id).replace("STU-", ""));
    return Number.isFinite(number) ? Math.max(max, number) : max;
  }, 0);

  return `STU-${String(highest + 1).padStart(4, "0")}`;
}

// ============================================
// 2. RESPONSE HELPER
// ============================================

function createResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}

// ============================================
// 3. MOCK REST API
// ============================================

async function localApi(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const url = new URL(path, window.location.origin);
  const segments = url.pathname.split("/").filter(Boolean);
  const studentId = segments.length > 2
    ? decodeURIComponent(segments[2])
    : null;

  let students = readStudents();
  let body = {};

  if (options.body) {
    try {
      body = JSON.parse(options.body);
    } catch {
      return createResponse({
        message: "Invalid JSON request body"
      }, 400);
    }
  }

  // GET ALL STUDENTS
  if (method === "GET" && !studentId) {
    return createResponse({
      message: "Students retrieved successfully",
      total: students.length,
      data: students
    }, 200);
  }

  // GET STUDENT BY ID
  if (method === "GET" && studentId) {
    const student = students.find(item => item.id === studentId);

    if (!student) {
      return createResponse({
        message: "Student not found",
        id: studentId
      }, 404);
    }

    return createResponse({
      message: "Student retrieved successfully",
      data: student
    }, 200);
  }

  // POST - CREATE STUDENT
  if (method === "POST" && !studentId) {
    const validation = validateStudent(body);

    if (validation) {
      return createResponse({
        message: validation
      }, 400);
    }

    const duplicate = students.some(
      item => item.email.toLowerCase() === body.email.trim().toLowerCase()
    );

    if (duplicate) {
      return createResponse({
        message: "Email already exists"
      }, 409);
    }

    const newStudent = {
      id: generateStudentId(students),
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      city: body.city.trim(),
      country: body.country.trim()
    };

    students.push(newStudent);
    saveStudents(students);

    return createResponse({
      message: "Student created successfully",
      data: newStudent
    }, 201);
  }

  // PUT - UPDATE STUDENT
  if (method === "PUT" && studentId) {
    const index = students.findIndex(item => item.id === studentId);

    if (index === -1) {
      return createResponse({
        message: "Student not found",
        id: studentId
      }, 404);
    }

    const validation = validateStudent(body);

    if (validation) {
      return createResponse({
        message: validation
      }, 400);
    }

    const duplicate = students.some(
      item =>
        item.id !== studentId &&
        item.email.toLowerCase() === body.email.trim().toLowerCase()
    );

    if (duplicate) {
      return createResponse({
        message: "Email already belongs to another student"
      }, 409);
    }

    const updatedStudent = {
      id: studentId,
      name: body.name.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      city: body.city.trim(),
      country: body.country.trim()
    };

    students[index] = updatedStudent;
    saveStudents(students);

    return createResponse({
      message: "Student updated successfully",
      data: updatedStudent
    }, 200);
  }

  // DELETE - REMOVE STUDENT
  if (method === "DELETE" && studentId) {
    const index = students.findIndex(item => item.id === studentId);

    if (index === -1) {
      return createResponse({
        message: "Student not found",
        id: studentId
      }, 404);
    }

    const deletedStudent = students[index];

    students.splice(index, 1);
    saveStudents(students);

    return createResponse({
      message: "Student deleted successfully",
      id: studentId,
      data: deletedStudent
    }, 200);
  }

  return createResponse({
    message: "Method or endpoint not supported"
  }, 405);
}

// ============================================
// 4. VALIDATION
// ============================================

function validateStudent(student) {
  const requiredFields = [
    "name",
    "email",
    "phone",
    "city",
    "country"
  ];

  for (const field of requiredFields) {
    if (
      typeof student[field] !== "string" ||
      !student[field].trim()
    ) {
      return `${field} is required`;
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(student.email.trim())) {
    return "Please provide a valid email address";
  }

  return null;
}

// ============================================
// 5. API FETCH
// ============================================

// First attempts a browser fetch so Playwright page.route()
// can intercept it. If Netlify returns a non-JSON fallback page,
// use the localStorage mock instead.

async function apiFetch(path, options = {}) {
  try {
    const response = await fetch(path, options);
    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      return response;
    }
  } catch (error) {
    console.warn("Network request unavailable; using local mock API.");
  }

  return localApi(path, options);
}

// ============================================
// 6. DISPLAY RESPONSE
// ============================================

async function showOperationResponse(operation, response, elapsed) {
  const body = await response.json();

  $(`${operation}Response`).textContent =
    JSON.stringify(body, null, 2);

  $(`${operation}Meta`).innerHTML = `
    <span>Status: ${response.status} ${response.statusText}</span>
    <span>Time: ${elapsed} ms</span>
  `;

  addHistory(
    operation.toUpperCase(),
    response.url || "",
    response.status,
    elapsed
  );

  await refreshStudentTable();

  return body;
}

function addHistory(method, endpoint, status, elapsed) {
  const historyRows = $("historyRows");

  if (historyRows.querySelector("td[colspan='4']")) {
    historyRows.innerHTML = "";
  }

  const row = document.createElement("tr");

  const values = [
    method,
    endpoint,
    status,
    elapsed
  ];

  values.forEach(value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);
  });

  historyRows.prepend(row);
}

async function executeOperation(operation, path, options = {}) {
  const started = performance.now();

  try {
    const response = await apiFetch(path, options);
    const elapsed = Math.round(performance.now() - started);

    return await showOperationResponse(
      operation,
      response,
      elapsed
    );
  } catch (error) {
    $(`${operation}Response`).textContent = error.message;
    $(`${operation}Meta`).textContent = "Request failed";
    console.error(error);
    return null;
  }
}

// ============================================
// 7. TAB SWITCHING
// ============================================

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => {
      tab.classList.remove("active");
    });

    document.querySelectorAll(".operation").forEach(panel => {
      panel.classList.remove("active");
    });

    button.classList.add("active");
    $(button.dataset.tab).classList.add("active");
  });
});

// ============================================
// 8. GET OPERATION
// ============================================

$("getButton").addEventListener("click", async () => {
  const id = $("getStudentId").value.trim();

  const endpoint = id
    ? `${API_BASE}/${encodeURIComponent(id)}`
    : API_BASE;

  await executeOperation("get", endpoint, {
    method: "GET"
  });
});

// ============================================
// 9. POST OPERATION
// ============================================

function getPostStudent() {
  return {
    name: $("postName").value,
    email: $("postEmail").value,
    phone: $("postPhone").value,
    city: $("postCity").value,
    country: $("postCountry").value
  };
}

function updatePostPreview() {
  $("postRequestPreview").textContent =
    JSON.stringify(getPostStudent(), null, 2);
}

[
  "postName",
  "postEmail",
  "postPhone",
  "postCity",
  "postCountry"
].forEach(id => {
  $(id).addEventListener("input", updatePostPreview);
});

$("postButton").addEventListener("click", async () => {
  const student = getPostStudent();

  await executeOperation("post", API_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });
});

// ============================================
// 10. PUT OPERATION
// ============================================

function getPutStudent() {
  return {
    name: $("putName").value,
    email: $("putEmail").value,
    phone: $("putPhone").value,
    city: $("putCity").value,
    country: $("putCountry").value
  };
}

function updatePutPreview() {
  $("putRequestPreview").textContent =
    JSON.stringify(getPutStudent(), null, 2);
}

[
  "putName",
  "putEmail",
  "putPhone",
  "putCity",
  "putCountry"
].forEach(id => {
  $(id).addEventListener("input", updatePutPreview);
});

// Load an existing student into the PUT form
$("loadPutButton").addEventListener("click", async () => {
  const id = $("putStudentId").value.trim();

  if (!id) {
    alert("Please enter a Student ID");
    return;
  }

  const response = await apiFetch(
    `${API_BASE}/${encodeURIComponent(id)}`,
    { method: "GET" }
  );

  const result = await response.json();

  if (!response.ok) {
    $("putResponse").textContent =
      JSON.stringify(result, null, 2);
    $("putMeta").textContent = `Status: ${response.status}`;
    return;
  }

  const student = result.data;

  $("putName").value = student.name;
  $("putEmail").value = student.email;
  $("putPhone").value = student.phone;
  $("putCity").value = student.city;
  $("putCountry").value = student.country;

  updatePutPreview();

  $("putResponse").textContent =
    "Student details loaded. Edit the fields and click Execute PUT.";
  $("putMeta").textContent = "";
});

$("putButton").addEventListener("click", async () => {
  const id = $("putStudentId").value.trim();

  if (!id) {
    alert("Please enter a Student ID");
    return;
  }

  await executeOperation(
    "put",
    `${API_BASE}/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(getPutStudent())
    }
  );
});

// ============================================
// 11. DELETE OPERATION
// ============================================

$("deleteButton").addEventListener("click", async () => {
  const id = $("deleteStudentId").value.trim();

  if (!id) {
    alert("Please enter a Student ID");
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to delete student ${id}?`
  );

  if (!confirmed) return;

  await executeOperation(
    "delete",
    `${API_BASE}/${encodeURIComponent(id)}`,
    {
      method: "DELETE"
    }
  );
});

// ============================================
// 12. STUDENT TABLE
// ============================================

async function refreshStudentTable() {
  const response = await apiFetch(API_BASE, {
    method: "GET"
  });

  const result = await response.json();
  const rows = $("studentRows");

  rows.innerHTML = "";

  if (!response.ok || !Array.isArray(result.data) ||
      result.data.length === 0) {
    rows.innerHTML =
      `<tr><td colspan="6">No student records found.</td></tr>`;
    return;
  }

  result.data.forEach(student => {
    const row = document.createElement("tr");

    [
      student.id,
      student.name,
      student.email,
      student.phone,
      student.city,
      student.country
    ].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value ?? "";
      row.appendChild(cell);
    });

    rows.appendChild(row);
  });
}

$("refreshStudents").addEventListener(
  "click",
  refreshStudentTable
);

// ============================================
// 13. CLEAR API HISTORY
// ============================================

$("clearHistory").addEventListener("click", () => {
  $("historyRows").innerHTML =
    `<tr><td colspan="4">No requests executed yet.</td></tr>`;
});

// ============================================
// 14. INITIAL PAGE LOAD
// ============================================

updatePostPreview();
updatePutPreview();
refreshStudentTable();