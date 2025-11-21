import React from 'react';
import { Form } from 'react-bootstrap';

const Checkbox = ({ label, checked, onChange, required, ...props }) => {
  return (
    <Form.Check
      type="checkbox"
      label={label}
      checked={checked}
      onChange={onChange}
      required={required}
      {...props}
    />
  );
};

export default Checkbox;

