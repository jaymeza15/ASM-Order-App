function getTemplateBData(tab) {
    return getEntriesByStatus(tab).map((entry) => ({
        id: entry.id,
        dateTime: entry.received_at,
        sender: entry.sender,
        subject: entry.subject,
        email: entry.sender_email
    }));
}

function renderTemplateB(rows) {
    const tableBody = document.getElementById("tableBodyB");
    if (!tableBody) return;

    tableBody.innerHTML = rows.map((row) => `
        <div class="table-row table-grid cols-b" data-entry-id="${row.id}">
            <div class="td">${row.dateTime}</div>
            <div class="td">${row.sender}</div>
            <div class="td">${row.subject}</div>
            <div class="td">${row.email}</div>
        </div>
    `).join("");

    setupRowSelectionB();
}

function setupRowSelectionB() {
    const rows = document.querySelectorAll("#tableBodyB .table-row");
    rows.forEach((row) => {
        row.addEventListener("click", () => {
            rows.forEach((item) => item.classList.remove("selected"));
            row.classList.add("selected");
            SELECTED_ENTRY_ID = row.dataset.entryId;
        });
    });
}