import api from './api'

export async function createExchange(exchangeBody) {
    const response = await api.post('/api/exchanges', exchangeBody)
    return response.data
}

export async function getAllExchanges() {
    const response = await api.get('/api/exchanges')
    return response.data
}

export async function getExchangeById(id) {
    const response = await api.get(`/api/exchanges/${id}`)
    return response.data
}

export async function updateExchange(id, exchangeBody) {
    const response = await api.put(`/api/exchanges/${id}`, exchangeBody)
    return response.data
}

export async function deleteExchange(id) {
    const response = await api.delete(`/api/exchanges/${id}`)
}