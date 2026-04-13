function getTemplateAData(tab) {
    return getEntriesByStatus(tab).map((entry) => ({
        id: entry.id,
        dateTime: entry.received_at,
        company: entry.company,
        email: entry.sender_email
    }));
}

function renderTemplateA(rows) {
    const tableBody = document.getElementById("tableBodyA");
    if (!tableBody) return;

    tableBody.innerHTML = rows.map((row) => `
        <div class="table-row table-grid cols-a" data-entry-id="${row.id}">
            <div class="td">${row.dateTime}</div>
            <div class="td">${row.company}</div>
            <div class="td">${row.email}</div>
        </div>
    `).join("");

    setupRowSelectionA();
}

function setupRowSelectionA() {
    const rows = document.querySelectorAll("#tableBodyA .table-row");
    rows.forEach((row) => {
        row.addEventListener("click", () => {
            rows.forEach((item) => item.classList.remove("selected"));
            row.classList.add("selected");
            SELECTED_ENTRY_ID = row.dataset.entryId;
        });
    });
}