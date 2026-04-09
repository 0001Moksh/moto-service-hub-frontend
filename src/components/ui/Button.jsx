import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';

export const Button = ({
  children,
  variant = 'contained',
  color = 'primary',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  size = 'medium',
  ...props
}) => {
  return (
    <MuiButton
      type={type}
      variant={variant}
      color={color}
      disabled={disabled || isLoading}
      fullWidth={fullWidth}
      onClick={onClick}
      size={size}
      {...props}
    >
      {isLoading ? (
        <CircularProgress size={24} color="inherit" style={{ marginRight: '8px' }} />
      ) : null}
      {children}
    </MuiButton>
  );
};
