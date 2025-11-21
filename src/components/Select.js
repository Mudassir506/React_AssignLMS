import React from 'react';
import { Form } from 'react-bootstrap';

const Select = ({ label, value, onChange, options = [], placeholder, required, error, ...props }) => {
  return (
    <Form.Group className="mb-3">
      {label && <Form.Label>{label} {required && <span className="text-danger">*</span>}</Form.Label>}
      <Form.Select
        value={value}
        onChange={onChange}
        required={required}
        isInvalid={!!error}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option, index) => (
          <option key={index} value={typeof option === 'object' ? option.value : option}>
            {typeof option === 'object' ? option.label : option}
          </option>
        ))}
      </Form.Select>
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
};

export default Select;

