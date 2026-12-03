import api from './axios'

export const getCouriers = () => {
    return api.get('/couriers')
}

export const createCourier = (courier) => {
    return api.post('/couriers', courier)
}

export const updateCourier = (id, courier) => {
    return api.put(`/couriers/${id}`, courier)
}

export const deleteCourier = (id) => {
    return api.delete(`/couriers/${id}`)
}