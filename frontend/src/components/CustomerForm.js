import React, { useState, useEffect } from 'react';

function CustomerForm({ onCreate, onUpdate, customerToEdit, setCustomerToEdit }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    if (customerToEdit) {
      setForm(customerToEdit);
    } else {
      setForm({ name: '', email: '', phone: '', address: '' });
    }
  }, [customerToEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (customerToEdit) {
      onUpdate(form);
    } else {
      onCreate(form);
    }
    setForm({ name: '', email: '', phone: '', address: '' });
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
      <button>{customerToEdit ? 'Update' : 'Add'}</button>
      {customerToEdit && <button type="button" onClick={() => setCustomerToEdit(null)}>Cancel Edit</button>}
    </form>
  );
}

export default CustomerForm;
