import React from 'react';
import { Button as BootstrapButton } from 'react-bootstrap';

const Button = ({ children, variant = 'primary', onClick, disabled, type = 'button', className = '', ...props }) => {
  return (
    <BootstrapButton
      variant={variant}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={className}
      {...props}
    >
      {children}
    </BootstrapButton>
  );
};

export default Button;

