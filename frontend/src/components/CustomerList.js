import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { customerService } from '../services/customerService';
import ConfirmDialog from './ConfirmDialog';
import './CustomerList.css';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ show: false, customer: null });

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async (searchTerm = '') => {
    try {
      setLoading(true);
      const data = await customerService.getCustomers(searchTerm);
      setCustomers(data || []);
    } catch (error) {
      setMessage(`Error loading customers: ${error.message}`);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    
    // Debounce search
    const timeoutId = setTimeout(() => {
      loadCustomers(value);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  const handleDeleteClick = (customer) => {
    setDeleteDialog({ show: true, customer });
  };

  const handleDeleteConfirm = async () => {
    try {
      await customerService.deleteCustomer(deleteDialog.customer.customerId);
      setMessage('Customer deleted successfully!');
      loadCustomers(search);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(`Error deleting customer: ${error.message}`);
    } finally {
      setDeleteDialog({ show: false, customer: null });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ show: false, customer: null });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading customers...</div>;
  }

  return (
    <div className="customer-list-container">
      <div className="header">
        <h1>Customer Management System</h1>
        <Link to="/add" className="btn-primary">Add New Customer</Link>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      {customers.length === 0 ? (
        <div className="empty-state">
          <p>No customers found.</p>
          <Link to="/add" className="btn-primary">Add your first customer</Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Registration Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{formatDate(customer.registrationDate)}</td>
                  <td className="actions">
                    <Link 
                      to={`/customer/${customer.customerId}`} 
                      className="btn-link"
                    >
                      View
                    </Link>
                    <Link 
                      to={`/edit/${customer.customerId}`} 
                      className="btn-link"
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={() => handleDeleteClick(customer)}
                      className="btn-danger"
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

      <ConfirmDialog
        show={deleteDialog.show}
        title="Delete Customer"
        message={`Are you sure you want to delete ${deleteDialog.customer?.name}? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
};

export default CustomerList;
