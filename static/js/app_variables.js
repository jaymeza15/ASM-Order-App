// App-wide variables and option lists for ASM Order Tracker

const STATUS_OPTIONS = [
    "priority",
    "incoming",
    "quote",
    "hold",
    "submitted",
    "in_progress",
    "ready",
    "completed",
    "removed"
];

const EMAIL_ONLY_STATUSES = ["priority", "incoming"];

const ENTRY_TYPE_OPTIONS = ["email", "manual"];

const ORDER_TYPE_OPTIONS = ["FAB", "STOCK", "BOTH"];

const METAL_OPTIONS = ["Galv 26", "Galv 24", "S.S", "Alum", "MIXED"];

const LINER_OPTIONS = ["1/2L", "1L", "NL"];

const TAB_TITLES = {
    priority: "Priority",
    incoming: "Incoming",
    quote: "Quote",
    hold: "Hold",
    submitted: "Submitted",
    in_progress: "In Progress",
    ready: "Ready",
    completed: "Completed",
    removed: "Removed"
};

const ENTRY_LABELS = {
    status: "Status",
    received_at: "Date/Time Received",
    order_type: "Type",
    company: "Company",
    sender: "Sender",
    sender_email: "Sender Email",
    subject: "Subject",
    po_number: "P.O.",
    pieces: "#Pieces",
    metal: "Metal",
    liner: "Liner",
    price: "Price",
    deadline: "Deadline",
    completed_at: "Date Completed",
    picked_up_at: "Date Picked Up",
    entry_type: "Entry",
    notes: "Notes"
};

const EMPTY_ENTRY_TEMPLATE = {
    id: "",
    status: "quote",
    received_at: "",
    order_type: "",
    company: "",
    sender: "",
    sender_email: "",
    subject: "",
    po_number: "",
    pieces: "",
    metal: "",
    liner: "",
    price: "",
    deadline: "",
    completed_at: "",
    picked_up_at: "",
    entry_type: "manual",
    notes: ""
};

let ACTIVE_TAB = "priority";
let SELECTED_ENTRY_ID = null;

const ALL_ENTRIES = [
    ...PRIORITY_EMAIL_TESTDATA,
    ...INCOMING_EMAIL_TESTDATA
];

function getEntriesByStatus(status) {
    return ALL_ENTRIES.filter(entry => entry.status === status);
}

function getEntryById(entryId) {
    return ALL_ENTRIES.find(entry => entry.id === entryId);
}