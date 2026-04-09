import React from 'react';
import { Card as MuiCard, CardContent, CardActions, CardHeader } from '@mui/material';

export const Card = ({
  children,
  headerTitle,
  headerSubheader,
  footer,
  className = '',
  ...props
}) => {
  return (
    <MuiCard className={className} {...props}>
      {(headerTitle || headerSubheader) && (
        <CardHeader title={headerTitle} subheader={headerSubheader} />
      )}
      <CardContent>{children}</CardContent>
      {footer && <CardActions>{footer}</CardActions>}
    </MuiCard>
  );
};
