import React from 'react';

function CustomerList({ customers, onEdit, onDelete }) {
  return (
    <ul>
      {customers.map((c) => (
        <li key={c.id}>
          {c.name} | {c.email}
          <button onClick={() => onEdit(c)}>Edit</button>
          <button onClick={() => onDelete(c.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default CustomerList;
