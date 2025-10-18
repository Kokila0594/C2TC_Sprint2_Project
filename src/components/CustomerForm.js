import React, { useState, useEffect } from "react";
import "./CustomerForm.css"; // Import form styles

const CustomerForm = ({ fetchCustomers, editingCustomer, setEditingCustomer }) => {
  // Use snake_case to match the Java Entity
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone: "",
    address: "",
    date_of_birth: "",
    gender: "",
  });

  const initialState = {
    customer_name: "",
    email: "",
    phone: "",
    address: "",
    date_of_birth: "",
    gender: "",
  };

  // When editingCustomer changes, populate the form
  useEffect(() => {
    if (editingCustomer) {
      // Populate form with existing customer data
      setFormData({
        customer_name: editingCustomer.customer_name || "",
        email: editingCustomer.email || "",
        phone: editingCustomer.phone || "",
        address: editingCustomer.address || "",
        date_of_birth: editingCustomer.date_of_birth || "",
        gender: editingCustomer.gender || "",
      });
    } else {
      // Clear form when not editing
      setFormData(initialState);
    }
  }, [editingCustomer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Use c_id (from Java) instead of customerId
    const url = editingCustomer
      ? `http://localhost:8080/customerservices/${editingCustomer.c_id}`
      : "http://localhost:8080/customerservices";

    const method = editingCustomer ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // formData is already in correct snake_case format
      });

      if (!response.ok) throw new Error("Network response was not ok");

      fetchCustomers(); // Refresh the list in App.js
      setEditingCustomer(null); // Reset edit mode
      setFormData(initialState); // Clear the form
    } catch (error) {
      console.error("Error saving customer:", error);
      alert("Failed to save customer. Check console for details.");
    }
  };

  return (
    <div className="customer-form-container">
      <h2>{editingCustomer ? "Edit Customer" : "Add Customer"}</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Display ID when editing, but disable it */}
        {editingCustomer && (
          <div className="form-group">
            <label>Customer ID</label>
            <input
              type="number"
              name="c_id"
              value={editingCustomer.c_id}
              disabled
            />
          </div>
        )}
        
        {/* Use snake_case for "name" and "value" attributes */}
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="customer_name"
            placeholder="Customer Name"
            value={formData.customer_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="date_of_birth"
            placeholder="Date of Birth"
            value={formData.date_of_birth}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <input
            type="text"
            name="gender"
            placeholder="Gender"
            value={formData.gender}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" className="btn-submit">
          {editingCustomer ? "Update" : "Add"} Customer
        </button>
        {editingCustomer && (
          <button type="button" className="btn-cancel" onClick={() => setEditingCustomer(null)}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default CustomerForm;