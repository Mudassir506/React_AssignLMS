import React from 'react';
import { Button } from 'react-bootstrap';

const IconButton = ({ children, onClick, color = 'primary', size, ...props }) => {
  const variantMap = {
    primary: 'primary',
    secondary: 'secondary',
    success: 'success',
    danger: 'danger',
    warning: 'warning',
    info: 'info',
    light: 'light',
    dark: 'dark',
    error: 'danger'
  };

  return (
    <Button
      variant={variantMap[color] || 'primary'}
      onClick={onClick}
      size={size}
      className="me-1"
      {...props}
    >
      {children}
    </Button>
  );
};

export default IconButton;
