import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import './ServiceForm.css';

const ServiceForm = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      customerName: '',
      email: '',
      serviceType: '',
      priorityLevel: '',
      description: ''
    }
  });

  const serviceTypes = ['Technical', 'Billing', 'General', 'Complaint'];
  const priorityLevels = ['Low', 'Medium', 'High', 'Urgent'];

  const onSubmit = async (data) => {
    try {
      setSubmitError(null);
      console.log('Form submitted successfully:', data);
      
      // Reset form immediately after successful submission
      reset();
      
      // Show success message in the reset form
      setShowSuccessMessage(true);
      
    } catch (error) {
      setSubmitError('Failed to submit service request. Please try again.');
      console.error('Submission error:', error);
    }
  };

  // Handle form reset
  const handleReset = () => {
    reset();
    setShowSuccessMessage(false);
    setSubmitError(null);
  };

  // Hide success message when user interacts with form-actions or form-group elements
  useEffect(() => {
    if (!showSuccessMessage) return;

    // Add a small delay to prevent immediate triggering from the submit action
    const timeoutId = setTimeout(() => {
      const handleFormInteraction = (event) => {
        const target = event.target;
        
        // Exclude submit buttons from triggering the hide logic
        if (target.type === 'submit' || target.textContent?.includes('Submit')) {
          return;
        }
        
        // Check if the event target is within a form-actions element (but not submit buttons)
        const isFormAction = target.closest('.form-actions') && target.type !== 'submit';
        
        // Check if the event target is an input element within a form-group
        const isFormGroupInput = target.closest('.form-group') && 
          (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA');
        
        if (isFormAction || isFormGroupInput) {
          console.log('Hiding success message due to interaction with:', target);
          setShowSuccessMessage(false);
        }
      };

      // Add event listeners for various interaction types
      document.addEventListener('click', handleFormInteraction);
      document.addEventListener('input', handleFormInteraction);
      document.addEventListener('focus', handleFormInteraction, true); // Use capture phase
      document.addEventListener('keydown', handleFormInteraction);

      // Store the cleanup function
      window.cleanupFormListeners = () => {
        document.removeEventListener('click', handleFormInteraction);
        document.removeEventListener('input', handleFormInteraction);
        document.removeEventListener('focus', handleFormInteraction, true);
        document.removeEventListener('keydown', handleFormInteraction);
      };
    }, 100); // Small delay to prevent immediate triggering

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
      if (window.cleanupFormListeners) {
        window.cleanupFormListeners();
        window.cleanupFormListeners = null;
      }
    };
  }, [showSuccessMessage]);

  return (
    <>
      <div className="form-actions">
        <button type="submit" form="service-form" className="btn btn-primary">
          Submit Request
        </button>
        <button type="button" onClick={handleReset} className="btn btn-secondary">
          View Requests
        </button>
      </div>
      
      <div className="service-form-container">
        <form onSubmit={handleSubmit(onSubmit)} className="service-form" id="service-form">
          <h2>Customer Service Request</h2>
          
          {/* Success Alert */}
          {showSuccessMessage && (
            <div className="alert alert-success">
              <span className="success-message">Service Request Submitted Successfully!</span>
            </div>
          )}
          
          {/* Error Alert */}
          {submitError && (
            <div className="alert alert-error">
              <span className="error-message">{submitError}</span>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="customerName">
              Customer Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="customerName"
              {...register('customerName', {
                required: 'Customer name is required',
                minLength: {
                  value: 2,
                  message: 'Customer name must be at least 2 characters long'
                }
              })}
              className={errors.customerName ? 'error' : ''}
            />
            {errors.customerName && (
              <span className="error-message">{errors.customerName.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address'
                }
              })}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && (
              <span className="error-message">{errors.email.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="serviceType">
              Service Type <span className="required">*</span>
            </label>
            <select
              id="serviceType"
              {...register('serviceType', {
                required: 'Service type is required'
              })}
              className={errors.serviceType ? 'error' : ''}
            >
              <option value="">Select a service type</option>
              {serviceTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.serviceType && (
              <span className="error-message">{errors.serviceType.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="priorityLevel">
              Priority Level <span className="required">*</span>
            </label>
            <select
              id="priorityLevel"
              {...register('priorityLevel', {
                required: 'Priority level is required'
              })}
              className={errors.priorityLevel ? 'error' : ''}
            >
              <option value="">Select priority level</option>
              {priorityLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            {errors.priorityLevel && (
              <span className="error-message">{errors.priorityLevel.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              {...register('description', {
                required: 'Description is required',
                minLength: {
                  value: 10,
                  message: 'Description must be at least 10 characters long'
                }
              })}
              className={errors.description ? 'error' : ''}
              rows="4"
            />
            {errors.description && (
              <span className="error-message">{errors.description.message}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit Service Request
            </button>
          </div>

        </form>
      </div>
    </>
  );
};

export default ServiceForm;
