import React from 'react';
import './ServiceForm.css';

const ServiceDetails = () => {
  // Sample data for demo
  const serviceRequests = [
    {
      id: '001',
      customerName: 'Juan Dela Cruz',
      email: 'juan.Dcruz@email.com',
      serviceType: 'Technical',
      priority: 'Urgent',
      status: 'In Progress',
      description: 'Connection failed. Device is connected to the Wi-Fi but has no internet access.',
      submittedAt: '2025-10-01T12:00:00Z'
    }
  ];

  // Function to get priority badge class
  const getPriorityBadgeClass = (priority) => {
    switch (priority.toLowerCase()) {
      case 'low':
        return 'badge badge-low';
      case 'medium':
        return 'badge badge-medium';
      case 'high':
        return 'badge badge-high';
      case 'urgent':
        return 'badge badge-urgent';
      default:
        return 'badge';
    }
  };

  // Function to get status badge class
  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'open':
        return 'badge badge-open';
      case 'pending':
        return 'badge badge-pending';
      case 'in progress':
        return 'badge badge-in-progress';
      case 'resolved':
        return 'badge badge-resolved';
      default:
        return 'badge';
    }
  };

  // Function to format date and time
  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="service-details-container">
      <h2>Service Request Details</h2>
      
      <div className="table-container">
        <table className="service-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name & Email</th>
              <th>Service Type</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Description</th>
              <th>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {serviceRequests.map((request) => (
              <tr key={request.id}>
                <td className="id-cell">{request.id}</td>
                <td className="customer-cell">
                  <div className="customer-name">{request.customerName}</div>
                  <div className="customer-email">{request.email}</div>
                </td>
                <td className="service-type-cell">{request.serviceType}</td>
                <td className="priority-cell">
                  <span className={getPriorityBadgeClass(request.priority)}>
                    {request.priority}
                  </span>
                </td>
                <td className="status-cell">
                  <span className={getStatusBadgeClass(request.status)}>
                    {request.status}
                  </span>
                </td>
                <td className="description-cell">
                  <div className="description-text" title={request.description}>
                    {request.description}
                  </div>
                </td>
                <td className="date-cell">{formatDateTime(request.submittedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {serviceRequests.length === 0 && (
        <div className="no-data">
          <p>No service requests found.</p>
        </div>
      )}
    </div>
  );
};

export default ServiceDetails;
