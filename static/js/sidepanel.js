const ACTION_MAP = {
    priority: ["Quote", "Hold", "Submit", "X"],
    incoming: ["Quote", "Hold", "Submit", "X"],
    quote: ["Hold", "Submit", "X"],
    hold: ["Submit", "X"],
    submitted: ["Hold", "Programmed", "X"],
    in_progress: ["Fabricated", "X"],
    ready: ["Picked Up", "X"],
    completed: ["Redo", "Remove"],
    removed: ["Redo", "Delete"]
};

function renderSidePanel(tabName) {
    const container = document.getElementById("action-buttons-container");
    if (!container) return;

    container.innerHTML = "";

    const actions = ACTION_MAP[tabName] || [];

    actions.forEach((action) => {
        const button = document.createElement("button");
        button.className = "action-btn";
        button.textContent = action;

        if (action === "X" || action === "Remove" || action === "Delete") {
            button.classList.add("danger-btn");
        }

        button.addEventListener("click", () => {
            handleEntryAction(action);
        });

        container.appendChild(button);
    });
}

function handleEntryAction(action) {
    if (!SELECTED_ENTRY_ID) {
        alert("Select an entry first.");
        return;
    }

    const entry = getEntryById(SELECTED_ENTRY_ID);
    if (!entry) return;

    const oldStatus = entry.status;

    const actionMap = {
        "Quote": "quote",
        "Hold": "hold",
        "Submit": "submitted",
        "Programmed": "in_progress",
        "Fabricated": "ready",
        "Picked Up": "completed",
        "Redo": "hold",
        "Remove": "removed",
        "Delete": "removed",
        "X": "removed"
    };

    const newStatus = actionMap[action];
    if (!newStatus) return;

    entry.status = newStatus;

    entry.history = entry.history || [];
    entry.history.push({
        action: action,
        from: oldStatus,
        to: newStatus,
        timestamp: new Date().toLocaleString()
    });

    SELECTED_ENTRY_ID = null;

    renderTabTable(ACTIVE_TAB);
    renderSidePanel(ACTIVE_TAB);
}