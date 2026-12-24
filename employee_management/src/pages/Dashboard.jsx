import React, { useState, useEffect } from "react";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import SearchBar from "../components/SearchBar";

import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "../services/employeeService";

function Dashboard() {

  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Load employees from backend
  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load employees");
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Add or Update employee
  const handleSubmit = async (employee) => {
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, employee);
      } else {
        await addEmployee(employee);
      }

      await loadEmployees();
      setEditingEmployee(null);

    } catch (error) {
      console.error(error);
      alert("Failed to save employee");
    }
  };

  // Edit employee
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
  };

  // Delete employee
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      try {
        await deleteEmployee(id);
        await loadEmployees();

        if (editingEmployee?.id === id) {
          setEditingEmployee(null);
        }

      } catch (error) {
        console.error(error);
        alert("Failed to delete employee");
      }
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingEmployee(null);
  };

  // Search employees
  const filteredEmployees = employees.filter((emp) => {

    const search = searchTerm.toLowerCase();

    return (
      (emp.name ?? "").toLowerCase().includes(search) ||
      (emp.email ?? "").toLowerCase().includes(search) ||
      (emp.department ?? "").toLowerCase().includes(search) ||
      (emp.designation ?? "").toLowerCase().includes(search)
    );
  });

  return (

    <div className="dashboard">

      <header className="dashboard-header">
        <h1>Employee Management System</h1>
        <p>Manage your employees efficiently</p>
      </header>

      <div className="dashboard-content">

        <EmployeeForm
          onSubmit={handleSubmit}
          editingEmployee={editingEmployee}
          onCancel={handleCancel}
        />

        <div className="employee-section">

          <div className="employee-summary">
            <h2>All Employees</h2>
            <p>Total Employees: {employees.length}</p>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <EmployeeList
            employees={filteredEmployees}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;