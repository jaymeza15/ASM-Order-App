function renderTemplateD(rows) {
    const tableBody = document.getElementById("tableBodyD");
    if (!tableBody) return;

    tableBody.innerHTML = (rows || []).map((row) => `
        <div class="table-row table-grid cols-d">
            <div class="td">${row.dateTime || ""}</div>
            <div class="td">${row.type || ""}</div>
            <div class="td">${row.companyName || ""}</div>
            <div class="td">${row.po || ""}</div>
            <div class="td">${row.pieces || ""}</div>
            <div class="td">${row.liner || ""}</div>
            <div class="td">${row.deadline || ""}</div>
        </div>
    `).join("");
}