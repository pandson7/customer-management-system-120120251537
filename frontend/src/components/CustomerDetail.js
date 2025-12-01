import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { customerService } from '../services/customerService';
import ConfirmDialog from './ConfirmDialog';
import './CustomerDetail.css';

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ show: false });

  useEffect(() => {
    loadCustomer();
  }, [id]);

  const loadCustomer = async () => {
    try {
      setLoading(true);
      const data = await customerService.getCustomer(id);
      setCustomer(data);
    } catch (error) {
      setMessage(`Error loading customer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = () => {
    setDeleteDialog({ show: true });
  };

  const handleDeleteConfirm = async () => {
    try {
      await customerService.deleteCustomer(id);
      navigate('/', { state: { message: 'Customer deleted successfully!' } });
    } catch (error) {
      setMessage(`Error deleting customer: ${error.message}`);
      setDeleteDialog({ show: false });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ show: false });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading customer details...</div>;
  }

  if (!customer) {
    return (
      <div className="error-container">
        <h2>Customer Not Found</h2>
        <p>{message || 'The requested customer could not be found.'}</p>
        <Link to="/" className="btn-primary">Back to Customer List</Link>
      </div>
    );
  }

  return (
    <div className="customer-detail-container">
      <div className="header">
        <h1>Customer Details</h1>
        <div className="actions">
          <Link to={`/edit/${customer.customerId}`} className="btn-primary">
            Edit Customer
          </Link>
          <button onClick={handleDeleteClick} className="btn-danger">
            Delete Customer
          </button>
        </div>
      </div>

      {message && (
        <div className="message error">
          {message}
        </div>
      )}

      <div className="customer-details">
        <div className="detail-group">
          <label>Customer ID:</label>
          <span>{customer.customerId}</span>
        </div>

        <div className="detail-group">
          <label>Name:</label>
          <span>{customer.name}</span>
        </div>

        <div className="detail-group">
          <label>Email:</label>
          <span>{customer.email}</span>
        </div>

        <div className="detail-group">
          <label>Phone:</label>
          <span>{customer.phone}</span>
        </div>

        <div className="detail-group">
          <label>Address:</label>
          <span>{customer.address}</span>
        </div>

        <div className="detail-group">
          <label>Registration Date:</label>
          <span>{formatDate(customer.registrationDate)}</span>
        </div>

        <div className="detail-group">
          <label>Last Modified:</label>
          <span>{formatDate(customer.lastModified)}</span>
        </div>
      </div>

      <div className="navigation">
        <Link to="/" className="btn-secondary">Back to Customer List</Link>
      </div>

      <ConfirmDialog
        show={deleteDialog.show}
        title="Delete Customer"
        message={`Are you sure you want to delete ${customer.name}? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
};

export default CustomerDetail;
