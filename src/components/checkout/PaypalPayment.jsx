import { Alert, AlertTitle } from '@mui/material';
import React from 'react'

const PaypalPayment = () => {
  return (
    <div className='h-96 flex justify-center items-center'>
        <Alert severity='warning' variant='filled' style={{ maxWidth: "400px" }}>
            <AlertTitle>PayPal Payment Unavailable!</AlertTitle>
            Paypal payment method is currently unavailable. Please select another payment method to proceed with your order.
        </Alert>
    </div>
  )
}

export default PaypalPayment;