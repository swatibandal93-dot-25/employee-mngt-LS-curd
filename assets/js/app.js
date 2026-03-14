
    const employeeForm = document.getElementById('employeeForm');
    const employeeTableBody = document.getElementById('employeeTableBody');
    let employees = JSON.parse(localStorage.getItem('employees')) || [];

    // Function to read employees to the table
    function readEmployees() {
        employeeTableBody.innerHTML = '';
        employees.forEach((employee, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>
                    <button onclick="editEmployee(${employee.id})" class="btn btn-sm btn-outline-primary">Edit</button>
                    <button onclick="deleteEmployee(${employee.id})" class="btn btn-sm btn-outline-danger">Delete</button>
                </td>
            `;
            employeeTableBody.appendChild(row);
        });
    }

    // Function to add or update an employee
    employeeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('employeeId').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const department = document.getElementById('department').value;

        if (id) {
            // Update employee
            const index = employees.findIndex(emp => emp.id == id);
            if (index > -1) {
                employees[index] = { id: parseInt(id), name, email, department };
            }
        } else {
            // Create new employee
            const newEmployee = {
                id: Date.now(), // Simple unique ID generation
                name,
                email,
                department
            };
            employees.push(newEmployee);
        }

        saveEmployees();
        employeeForm.reset();
        document.getElementById('employeeId').value = ''; // Clear hidden ID
    });

    // Function to save employees to Local Storage
    function saveEmployees() {
        localStorage.setItem('employees', JSON.stringify(employees));
        readEmployees();
    }

    function editEmployee(id) {
        const employee = employees.find(emp => emp.id === id);
        if (employee) {
            document.getElementById('employeeId').value = employee.id;
            document.getElementById('name').value = employee.name;
            document.getElementById('email').value = employee.email;
            document.getElementById('department').value = employee.department;
        }
    };

    // Function to delete an employee (global scope for onclick)
    deleteEmployee = function(id) {
        employees = employees.filter(emp => emp.id !== id);
        saveEmployees();
    };

    // Initial read
    readEmployees();
