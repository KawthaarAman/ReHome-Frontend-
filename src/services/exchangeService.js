import api from './api'

export async function createExchange(exchangeBody) {
    const response = await api.post('/exchanges', exchangeBody)
    return response.data
}

export async function getAllExchanges() {
    const response = await api.get('/api/exchanges')
    return response.data
}

export async function getExchangeById(id) {
    const response = await api.get(`/exchanges/${id}`)
    return response.data
}

export async function updateExchange(id, exchangeBody) {
    const response = await api.put(`/exchanges/${id}`, exchangeBody)
    return response.data
}

export async function deleteExchange(id) {
    const response = await api.delete(`/exchanges/${id}`)
}