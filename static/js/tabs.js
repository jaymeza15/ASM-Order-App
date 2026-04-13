// const TAB_TITLES = {
//     priority: "Priority",
//     incoming: "Incoming",
//     quote: "Quote",
//     hold: "Hold",
//     submitted: "Submitted",
//     in_progress: "In Progress",
//     ready: "Ready",
//     completed: "Completed",
//     removed: "Removed"
// };

function getTemplateHTML(tab) {
    if (tab === "priority" || tab === "removed") {
        return `
            <div class="table-shell template-a">
                <div class="table-header table-grid cols-a">
                    <div class="th">Date/Time</div>
                    <div class="th">Company</div>
                    <div class="th">Email</div>
                </div>
                <div class="table-body" id="tableBodyA"></div>
            </div>
        `;
    }

    if (tab === "incoming") {
        return `
            <div class="table-shell template-b">
                <div class="table-header table-grid cols-b">
                    <div class="th">Date/Time</div>
                    <div class="th">Sender</div>
                    <div class="th">Subject</div>
                    <div class="th">Email</div>
                </div>
                <div class="table-body" id="tableBodyB"></div>
            </div>
        `;
    }

    if (tab === "quote") {
        return `
            <div class="table-shell template-c">
                <div class="table-header table-grid cols-c">
                    <div class="th">Date/Time</div>
                    <div class="th">Type</div>
                    <div class="th">Company/Name</div>
                    <div class="th">P.O</div>
                    <div class="th">#Pieces</div>
                    <div class="th">Liner</div>
                </div>
                <div class="table-body" id="tableBodyC"></div>
            </div>
        `;
    }

    const lastHeader = tab === "hold" ? "Reason" : "Deadline";

    return `
        <div class="table-shell template-d">
            <div class="table-header table-grid cols-d">
                <div class="th">Date/Time</div>
                <div class="th">Type</div>
                <div class="th">Company/Name</div>
                <div class="th">P.O</div>
                <div class="th">#Pieces</div>
                <div class="th">Liner</div>
                <div class="th">${lastHeader}</div>
            </div>
            <div class="table-body" id="tableBodyD"></div>
        </div>
    `;
}

function renderTabTable(tab) {
    const tableContainer = document.getElementById("table-container");
    if (!tableContainer) return;

    tableContainer.innerHTML = getTemplateHTML(tab);

    if (tab === "priority" || tab === "removed") {
        if (typeof renderTemplateA === "function") {
            renderTemplateA(getTemplateAData(tab));
        }
        return;
    }

    if (tab === "incoming") {
        if (typeof renderTemplateB === "function") {
            renderTemplateB(getTemplateBData(tab));
        }
        return;
    }

    if (tab === "quote") {
        if (typeof renderTemplateC === "function") {
            renderTemplateC([]);
        }
        return;
    }

    if (typeof renderTemplateD === "function") {
        renderTemplateD([]);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const contentTitle = document.getElementById("content-title");

    function activateTab(tab) {
        ACTIVE_TAB = tab;
        SELECTED_ENTRY_ID = null;

        tabButtons.forEach((btn) => {
            btn.classList.toggle("active-tab", btn.dataset.tab === tab);
        });

        if (contentTitle) {
            contentTitle.textContent = TAB_TITLES[tab] || "Tab";
        }

        renderTabTable(tab);

        if (typeof renderSidePanel === "function") {
            renderSidePanel(tab);
        }
    }

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activateTab(button.dataset.tab);
        });
    });

    activateTab("priority");
});