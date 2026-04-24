import { Alert, AlertTitle } from '@mui/material';
import React from 'react'

const UPIPayment = () => {
  return (
    <div className='h-96 flex justify-center items-center'>
        <Alert severity='warning' variant='filled' style={{ maxWidth: "400px" }}>
                <AlertTitle>UPI Payment Unavailable!</AlertTitle>
                UPI payment method is currently unavailable. Please select another payment method to proceed with your order.
        </Alert>
    </div>
  )
}

export default UPIPayment;