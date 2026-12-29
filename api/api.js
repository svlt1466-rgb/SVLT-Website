
// ============================================
// SVLT REST API PRACTICE LAB
// Real Backend: Node.js + Express + TiDB
// ============================================

// Working SVLT API domain
const API_BASE = "https://svltonline.in/api/students";

const $ = (id) => document.getElementById(id);

// ============================================
// 1. API REQUEST
// ============================================

async function apiFetch(path, options = {}) {
    const response = await fetch(path, options);
    return response;
}

// Safely read JSON or text responses
async function readResponse(response) {
    const text = await response.text();

    try {
        return JSON.parse(text);
    } catch {
        return {
            success: false,
            message: text || "Empty server response"
        };
    }
}

// ============================================
// 2. DISPLAY RESPONSE
// ============================================

async function showOperationResponse(operation, response, elapsed) {

    const body = await readResponse(response);

    $(`${operation}Response`).textContent =
        JSON.stringify(body, null, 2);

    $(`${operation}Meta`).textContent =
        `Status: ${response.status} | Time: ${elapsed} ms`;

    addHistory(
        operation.toUpperCase(),
        response.url,
        response.status,
        elapsed
    );

    await refreshStudentTable();

    return body;
}

// ============================================
// 3. REQUEST HISTORY
// ============================================

function addHistory(method, endpoint, status, elapsed) {

    const historyRows = $("historyRows");

    if (!historyRows) return;

    if (historyRows.querySelector("td[colspan='4']")) {
        historyRows.innerHTML = "";
    }

    const row = document.createElement("tr");

    [method, endpoint, status, elapsed].forEach(value => {

        const cell = document.createElement("td");
        cell.textContent = value;

        row.appendChild(cell);

    });

    historyRows.prepend(row);
}

// ============================================
// 4. EXECUTE API REQUEST
// ============================================

async function executeOperation(operation, path, options = {}) {

    const started = performance.now();

    try {

        const response = await apiFetch(path, options);

        const elapsed = Math.round(
            performance.now() - started
        );

        return await showOperationResponse(
            operation,
            response,
            elapsed
        );

    } catch (error) {

        $(`${operation}Response`).textContent =
            `Request failed: ${error.message}`;

        $(`${operation}Meta`).textContent =
            "Network or CORS error";

        console.error(error);

        return null;
    }
}

// ============================================
// 5. TAB SWITCHING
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

        const target = $(button.dataset.tab);

        if (target) {
            target.classList.add("active");
        }

    });

});

// ============================================
// 6. GET STUDENTS
// ============================================

$("getButton")?.addEventListener("click", async () => {

    const id = $("getStudentId").value.trim();

    const endpoint = id
        ? `${API_BASE}/${encodeURIComponent(id)}`
        : API_BASE;

    await executeOperation("get", endpoint, {
        method: "GET"
    });

});

// ============================================
// 7. POST STUDENT
// ============================================

function getPostStudent() {

    return {
        name: $("postName").value.trim(),
        email: $("postEmail").value.trim(),
        phone: $("postPhone").value.trim(),
        city: $("postCity").value.trim()
    };

}

function updatePostPreview() {

    $("postRequestPreview").textContent =
        JSON.stringify(getPostStudent(), null, 2);

}

["postName", "postEmail", "postPhone", "postCity"]
.forEach(id => {

    $(id)?.addEventListener("input", updatePostPreview);

});

$("postButton")?.addEventListener("click", async () => {

    const student = getPostStudent();

    if (!student.name || !student.email) {
        alert("Name and Email are required.");
        return;
    }

    await executeOperation("post", API_BASE, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

});

// ============================================
// 8. PUT STUDENT
// ============================================

function getPutStudent() {

    return {
        name: $("putName").value.trim(),
        email: $("putEmail").value.trim(),
        phone: $("putPhone").value.trim(),
        city: $("putCity").value.trim()
    };

}

function updatePutPreview() {

    $("putRequestPreview").textContent =
        JSON.stringify(getPutStudent(), null, 2);

}

["putName", "putEmail", "putPhone", "putCity"]
.forEach(id => {

    $(id)?.addEventListener("input", updatePutPreview);

});

// Load existing student

$("loadPutButton")?.addEventListener("click", async () => {

    const id = $("putStudentId").value.trim();

    if (!id) {
        alert("Please enter Student ID");
        return;
    }

    try {

        const response = await apiFetch(
            `${API_BASE}/${encodeURIComponent(id)}`
        );

        const result = await readResponse(response);

        if (!response.ok) {

            $("putResponse").textContent =
                JSON.stringify(result, null, 2);

            return;
        }

        const student = result.data;

        if (!student) {
            throw new Error("Student data not found in response.");
        }

        $("putName").value = student.name || "";
        $("putEmail").value = student.email || "";
        $("putPhone").value = student.phone || "";
        $("putCity").value = student.city || "";

        updatePutPreview();

        $("putResponse").textContent =
            "Student details loaded successfully.";

    } catch (error) {

        $("putResponse").textContent =
            `Request failed: ${error.message}`;

    }

});

// Update student

$("putButton")?.addEventListener("click", async () => {

    const id = $("putStudentId").value.trim();

    if (!id) {
        alert("Please enter Student ID");
        return;
    }

    const student = getPutStudent();

    if (!student.name || !student.email) {
        alert("Name and Email are required.");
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

            body: JSON.stringify(student)
        }
    );

});

// ============================================
// 9. DELETE STUDENT
// ============================================

$("deleteButton")?.addEventListener("click", async () => {

    const id = $("deleteStudentId").value.trim();

    if (!id) {
        alert("Please enter Student ID");
        return;
    }

    if (!confirm(`Delete student ${id}?`)) {
        return;
    }

    await executeOperation(
        "delete",
        `${API_BASE}/${encodeURIComponent(id)}`,
        {
            method: "DELETE"
        }
    );

});

// ============================================
// 10. STUDENT TABLE
// ============================================

async function refreshStudentTable() {

    const rows = $("studentRows");

    if (!rows) return;

    try {

        const response = await apiFetch(API_BASE);

        const result = await readResponse(response);

        rows.innerHTML = "";

        if (!response.ok || !Array.isArray(result.data)) {

            rows.innerHTML =
                `<tr><td colspan="5">Unable to load students: ${
                    result.message || response.status
                }</td></tr>`;

            return;
        }

        if (result.data.length === 0) {

            rows.innerHTML =
                `<tr><td colspan="5">No student records found.</td></tr>`;

            return;
        }

        result.data.forEach(student => {

            const row = document.createElement("tr");

            [
                student.id,
                student.name,
                student.email,
                student.phone,
                student.city
            ].forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            rows.appendChild(row);

        });

    } catch (error) {

        console.error("Student loading error:", error);

        rows.innerHTML =
            `<tr><td colspan="5">Backend connection failed: ${
                error.message
            }</td></tr>`;

    }

}

// Refresh button

$("refreshStudents")?.addEventListener(
    "click",
    refreshStudentTable
);

// ============================================
// 11. CLEAR HISTORY
// ============================================

$("clearHistory")?.addEventListener("click", () => {

    $("historyRows").innerHTML =
        `<tr><td colspan="4">No requests executed yet.</td></tr>`;

});

// ============================================
// 12. INITIAL PAGE LOAD
// ============================================

updatePostPreview();
updatePutPreview();
refreshStudentTable();

console.log("SVLT REST API Practice Lab initialized.");
console.log("API Base URL:", API_BASE);
