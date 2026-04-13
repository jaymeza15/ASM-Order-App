document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("priority-btn");

    if (!btn) return;

    btn.addEventListener("click", async () => {
        try {
            const popupResponse = await fetch("/priority-popup");
            const popupHtml = await popupResponse.text();

            const existingPopup = document.getElementById("priority-popup");
            if (existingPopup) existingPopup.remove();

            document.body.insertAdjacentHTML("beforeend", popupHtml);

            const popup = document.getElementById("priority-popup");
            const closeBtn = document.getElementById("close-popup");
            const companyList = document.getElementById("company-list");
            const employeeList = document.getElementById("employee-list");
            const employeeTitle = document.getElementById("employee-title");
            const addCompanyBtn = document.getElementById("add-company-btn");
            const addEmployeeBtn = document.getElementById("add-employee-btn");

            let selectedCompany = null;

            popup.classList.remove("hidden");

            closeBtn.addEventListener("click", () => {
                popup.remove();
            });

            popup.addEventListener("click", (event) => {
                if (event.target === popup) {
                    popup.remove();
                }
            });

            const dataResponse = await fetch("/static/testdata/prioritylist_testdata.json");
            const companies = await dataResponse.json();

            renderCompanies(
                companies,
                companyList,
                employeeList,
                employeeTitle,
                (companyObj) => {
                    selectedCompany = companyObj;
                }
            );

addCompanyBtn.addEventListener("click", async () => {
    const existingSubPopup = document.getElementById("add-company-popup");
    if (existingSubPopup) existingSubPopup.remove();

    const response = await fetch("/add-company-popup");
    const html = await response.text();

    document.body.insertAdjacentHTML("beforeend", html);

    const subPopup = document.getElementById("add-company-popup");
    const closeBtn = document.getElementById("close-add-company-popup");

    subPopup.classList.remove("hidden");

    closeBtn.addEventListener("click", () => {
        subPopup.remove();
    });

    subPopup.addEventListener("click", (event) => {
        if (event.target === subPopup) {
            subPopup.remove();
        }
    });
});

addEmployeeBtn.addEventListener("click", async () => {
    if (!selectedCompany) {
        alert("Select a company first");
        return;
    }

    const existingSubPopup = document.getElementById("add-employee-popup");
    if (existingSubPopup) existingSubPopup.remove();

    const response = await fetch("/add-employee-popup");
    const html = await response.text();

    document.body.insertAdjacentHTML("beforeend", html);

    const subPopup = document.getElementById("add-employee-popup");
    const closeBtn = document.getElementById("close-add-employee-popup");

    subPopup.classList.remove("hidden");

    closeBtn.addEventListener("click", () => {
        subPopup.remove();
    });

    subPopup.addEventListener("click", (event) => {
        if (event.target === subPopup) {
            subPopup.remove();
        }
    });
});

        } catch (error) {
            console.error("Error loading priority popup:", error);
        }
    });
});


function renderCompanies(companies, companyList, employeeList, employeeTitle, onSelectCompany) {
    companyList.innerHTML = "";
    employeeList.innerHTML = "";
    employeeTitle.textContent = "Employees";

    companies.forEach((companyObj, index) => {
        const li = document.createElement("li");
        li.className = "company-item";
        li.textContent = companyObj.company;
        li.dataset.index = index;

        li.addEventListener("click", () => {
            document.querySelectorAll(".company-item").forEach(item => {
                item.classList.remove("active-company");
            });

            li.classList.add("active-company");
            onSelectCompany(companyObj);
            renderEmployees(companyObj, employeeList, employeeTitle);
        });

        companyList.appendChild(li);
    });
}


function renderEmployees(companyObj, employeeList, employeeTitle) {
    employeeList.innerHTML = "";
    employeeTitle.textContent = `${companyObj.company} Employees`;

    companyObj.employees.forEach((employee) => {
        const li = document.createElement("li");
        li.className = "employee-item";

        li.innerHTML = `
            <div class="employee-name"><strong>${employee.name}</strong></div>
            <div class="employee-info">Phone: ${employee.phone}</div>
            <div class="employee-info">Email: ${employee.email}</div>
        `;

        employeeList.appendChild(li);
    });
}