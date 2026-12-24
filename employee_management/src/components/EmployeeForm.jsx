
import React, { useState, useEffect } from "react";

function EmployeeForm({ onSubmit, editingEmployee, onCancel }) {

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: ""
  });

  // Load employee details while editing
  useEffect(() => {
    if (editingEmployee) {
      setEmployee(editingEmployee);
    } else {
      setEmployee({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: ""
      });
    }
  }, [editingEmployee]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(employee);

    setEmployee({
      name: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: ""
    });
  };

  return (
    <div className="employee-form">

      <h2>
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={employee.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={employee.designation}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>

        {editingEmployee && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}

      </form>

    </div>
  );
}

export default EmployeeForm;
