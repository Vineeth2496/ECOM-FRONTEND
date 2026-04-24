import React from 'react'
import { FaShoppingCart } from 'react-icons/fa';

import { useSelector } from 'react-redux';
import useOrderFilter from '../../../hooks/useOrderFilter';
import OrderTable from './OrderTable';

const Orders = () => {
  // const adminOrder = [{ "orderId": 22, "email": "user1@example.com", "orderItems": [{ "orderItemId": 5, "product": { "productId": 2, "productName": "Wireless Earbuds Pro", "image": "58a06b52-3e14-4309-b89c-6bf1aa0bc43d.jpeg", "description": "Noise-cancelling wireless earbuds with advanced sound quality.", "quantity": 199, "price": 80.0, "discount": 15.0, "specialPrice": 68.0 }, "quantity": 1, "discount": 15.0, "orderedProductPrice": 68.0 }], "orderDate": "2026-04-19", "payment": { "paymentId": 22, "paymentMethod": "online", "pgPaymentId": "paymentIntent", "pgStatus": "succeeded", "pgResponseMessage": "Payment successful", "pgName": "Stripe" }, "totalAmount": 68.0, "orderStatus": "Order Accepted !", "addressId": 11 }, { "orderId": 23, "email": "testuser1@email.com", "orderItems": [{ "orderItemId": 6, "product": { "productId": 102, "productName": "Blender", "image": "9f868c2e-50fa-44f7-a5c8-4d188edba739.jpg", "description": "High-performance Blender having powerful features for modren family", "quantity": 28, "price": 500.0, "discount": 30.0, "specialPrice": 350.0 }, "quantity": 1, "discount": 30.0, "orderedProductPrice": 350.0 }], "orderDate": "2026-04-20", "payment": { "paymentId": 23, "paymentMethod": "online", "pgPaymentId": "paymentIntent", "pgStatus": "succeeded", "pgResponseMessage": "Payment successful", "pgName": "Stripe" }, "totalAmount": 350.0, "orderStatus": "Order Accepted !", "addressId": 13 }];
  // const pagination = {pageNumber: 0, pageSize: 50, totalElements: 3, totalPages: 1, lastPage: true};

  const {adminOrder, pagination} = useSelector((state) => state.order);

  useOrderFilter();

  const emptyOrder = !adminOrder || adminOrder?.length === 0;
  return (
    <div className='pb-6 pt-20'>
      {emptyOrder ? (
          <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
            <FaShoppingCart size={50} className='mb-3' />
            <h2 className='text-2xl font-semibold'>No Orders Placed Yet</h2>
          </div>
      ) : (
        <OrderTable adminOrder={adminOrder} pagination={pagination} />
      )}
    </div>
  )
}

export default Orders