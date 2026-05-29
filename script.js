let editId = null;

const employees=JSON.parse(localStorage.getItem("employees"))||[];

const addbtn = document.getElementById("addbtn");

addbtn.addEventListener("click", addEmployee);

function addEmployee() {

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const department =
    document.getElementById("department").value;

    const salary =
    document.getElementById("salary").value;

    if(editId !== null){

        const employee =
        employees.find(emp => emp.id === editId);

        employee.name = name;
        employee.email = email;
        employee.department = department;
        employee.salary = salary;

        editId = null;

        document.getElementById("addbtn").innerText =
        "Add Employee";

    }else{

        const employee = {
            id: Date.now(),
            name: name,
            email: email,
            department: department,
            salary: salary
        };

        employees.push(employee);
    }

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    renderEmployees();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}

function renderEmployees() {

    const table =
    document.getElementById("employeetable");

    table.innerHTML = "";

    employees.forEach(emp => {

        table.innerHTML += `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.salary}</td>
            <td>
            <button onclick="editEmployee(${emp.id})">Update </button>
                <button onclick="deleteEmployee(${emp.id})">Delete</button>
            </td>
        </tr>
        `;

    });
}
 function deleteEmployee(id)
    {
        const updateEmployees= employees.filter(emp=>emp.id !==id);
        employees.length=0;
        updateEmployees.forEach(emp=>{
            employees.push(emp);
        });
        localStorage.setItem("employees",JSON.stringify(employees));
        renderEmployees();
    }

    function editEmployee(id)
    {
        const employee = employees.find(emp=>emp.id ===id);
        document.getElementById("name").value =
    employee.name;

    document.getElementById("email").value =
    employee.email;

    document.getElementById("department").value =
    employee.department;

    document.getElementById("salary").value =
    employee.salary;

    editId=id;

    document.getElementById("addbtn").innerText="Update Employee";
    }
    renderEmployees();