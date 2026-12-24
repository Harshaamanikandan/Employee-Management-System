
import React from "react";

function EmployeeList({ employees, onEdit, onDelete }) {

  return (
    <div className="employee-list">

      <h2>Employee Details</h2>

      {employees.length === 0 ? (
        <p className="no-employees">
          No employees found. Please add an employee.
        </p>
      ) : (

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp, index) => (

                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>₹{emp.salary}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(emp)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => onDelete(emp.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>

              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default EmployeeList;
