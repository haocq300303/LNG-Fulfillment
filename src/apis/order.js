import apiClient from './apiClient'; 

export const getOrders = (params) => {
  return apiClient.get('/api/orders', {
    params: params,
  });
};

export const getOrderById = (orderId) => {
  return apiClient.get(`/api/orders/${orderId}`);
};

export const deleteOrder = (orderId) => {
  return apiClient.delete(`/api/orders/${orderId}`);
};

export const patchOrderItem = (orderId, itemId, data) => {
  return apiClient.patch(`/api/orders/${orderId}/items/${itemId}`, data);
};
