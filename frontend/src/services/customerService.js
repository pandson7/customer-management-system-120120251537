const API_BASE_URL = 'https://28w5ynhqnf.execute-api.us-east-1.amazonaws.com/prod';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || 'Request failed');
  }
  
  if (response.status === 204) {
    return null;
  }
  
  return response.json();
};

export const customerService = {
  async createCustomer(customerData) {
    const response = await fetch(`${API_BASE_URL}/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(customerData),
    });
    return handleResponse(response);
  },

  async getCustomers(search = '') {
    const url = search 
      ? `${API_BASE_URL}/customers?search=${encodeURIComponent(search)}`
      : `${API_BASE_URL}/customers`;
    
    const response = await fetch(url);
    return handleResponse(response);
  },

  async getCustomer(customerId) {
    const response = await fetch(`${API_BASE_URL}/customers/${customerId}`);
    return handleResponse(response);
  },

  async updateCustomer(customerId, customerData) {
    const response = await fetch(`${API_BASE_URL}/customers/${customerId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(customerData),
    });
    return handleResponse(response);
  },

  async deleteCustomer(customerId) {
    const response = await fetch(`${API_BASE_URL}/customers/${customerId}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },
};
