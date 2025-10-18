import React from "react";
import "./CustomerList.css"; // Import list styles

// This component now receives all its data and functions as props from App.js
const CustomerList = ({ customers, fetchCustomers, setEditingCustomer }) => {
  
  // Tell App.js which customer to edit
  const handleEdit = (customer) => {
    setEditingCustomer(customer);
  };

  // Handle delete and then tell App.js to refresh the list
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;

    try {
      await fetch(`http://localhost:8080/customerservices/${id}`, {
        method: "DELETE",
      });
      fetchCustomers(); // Refresh list via the function from App.js
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  return (
    <div className="customer-list-container">
      <h2>Customer List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Map over the "customers" prop */}
          {customers.map((cust) => (
            // Use snake_case keys from the backend data
            <tr key={cust.c_id}>
              <td>{cust.c_id}</td>
              <td>{cust.customer_name}</td>
              <td>{cust.email}</td>
              <td>{cust.phone}</td>
              <td>{cust.address}</td>
              
              {/* CORRECTION: Format the date string from the backend 
                into a readable local date (e.g., "10/19/2025")
              */}
              <td>
                {new Date(cust.date_of_birth).toLocaleDateString()}
              </td>
              
              <td>{cust.gender}</td>
              <td className="actions-cell">
                <button className="btn-edit" onClick={() => handleEdit(cust)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(cust.c_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;