import React from 'react';
import { TextField } from '@mui/material';

export const Input = ({
  label,
  value,
  onChange,
  error = false,
  helperText = '',
  type = 'text',
  fullWidth = true,
  required = false,
  ...props
}) => {
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      error={!!error}
      helperText={error || helperText}
      type={type}
      fullWidth={fullWidth}
      required={required}
      variant="outlined"
      margin="normal"
      {...props}
    />
  );
};
