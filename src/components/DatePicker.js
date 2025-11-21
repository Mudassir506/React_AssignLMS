import React from 'react';
import { Form } from 'react-bootstrap';

const DatePicker = ({ label, value, onChange, required, error, ...props }) => {
  return (
    <Form.Group className="mb-3">
      {label && <Form.Label>{label} {required && <span className="text-danger">*</span>}</Form.Label>}
      <Form.Control
        type="date"
        value={value}
        onChange={onChange}
        required={required}
        isInvalid={!!error}
        {...props}
      />
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
};

export default DatePicker;

