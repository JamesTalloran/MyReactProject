import api from './axios'

export const getOrders = () => {
    return api.get('/orders')
}

export const createOrder = (order) => {
    return api.post('/orders', order)
}

export const updateOrder = (id, order) => {
    return api.put(`/orders/${id}`, order)
}

export const deleteOrder = (id) => {
    return api.delete(`/orders/${id}`)
}