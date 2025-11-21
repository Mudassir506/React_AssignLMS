import React from 'react';
import { Form } from 'react-bootstrap';

const RadioButton = ({ label, name, value, checked, onChange, required, ...props }) => {
  return (
    <Form.Check
      type="radio"
      label={label}
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      required={required}
      {...props}
    />
  );
};

export default RadioButton;

