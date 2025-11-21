import React from 'react';
import { Form } from 'react-bootstrap';

const Input = ({ label, type = 'text', value, onChange, placeholder, required, error, ...props }) => {
  return (
    <Form.Group className="mb-3">
      {label && <Form.Label>{label} {required && <span className="text-danger">*</span>}</Form.Label>}
      <Form.Control
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        isInvalid={!!error}
        {...props}
      />
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
};

export default Input;

