import React, { useEffect, useState } from 'react';
import CustomerForm from '../components/CustomerForm';
import CustomerList from '../components/CustomerList';
import API from '../services/api';

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [customerToEdit, setCustomerToEdit] = useState(null);

  const loadCustomers = async () => {
    const res = await API.get('/customers');
    setCustomers(res.data);
  };
  
  const createCustomer = async (data) =>{
    await API.post('/customers', data);
    loadCustomers();
  }

  const updateCustomer = async (data) => {
    await API.put(`/customers/${data.id}`, data);
    setCustomerToEdit(null);
    loadCustomers();
  }

  const deleteCustomer = async (id) =>{
    await API.delete(`/customers/${id}`);
    loadCustomers();
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  return (
    <div>
      <h2>CRM Dashboard</h2>
      <CustomerForm 
        onCreate={createCustomer} 
        onUpdate={updateCustomer} 
        customerToEdit={customerToEdit} 
        setCustomerToEdit={setCustomerToEdit} 
      />
      <CustomerList 
        customers={customers} 
        onEdit={setCustomerToEdit} 
        onDelete={deleteCustomer} 
      />
    </div>
  );
}

export default Dashboard;
