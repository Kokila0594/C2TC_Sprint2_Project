import React, { useState, useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";
import "./App.css"; // Import main App styles

const App = () => {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

  // Fetch all customers from backend
  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:8080/customerservices");
      if (!response.ok) throw new Error("Network error");
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.error("Error fetching customers:", error);
      alert("Failed to fetch customers. Check backend server.");
    }
  };

  // Fetch customers on initial component load
  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="app-container">
      <h1>Customer Management System</h1>
      
      {/* The Form component. 
        We pass it the functions to refresh the list and manage the editing state.
      */}
      <CustomerForm
        fetchCustomers={fetchCustomers}
        editingCustomer={editingCustomer}
        setEditingCustomer={setEditingCustomer}
      />
      
      {/* The List component.
        We pass it the actual customer data and the function to set an item for editing.
      */}
      <CustomerList
        customers={customers}
        fetchCustomers={fetchCustomers}
        setEditingCustomer={setEditingCustomer}
      />
    </div>
  );
};

export default App;