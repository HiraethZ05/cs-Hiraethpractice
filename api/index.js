import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.response.use(
  response => {
    const { code, message, data } = response.data
    if (code === 200) {
      return data
    }
    return Promise.reject(new Error(message || '请求失败'))
  },
  error => {
    return Promise.reject(error)
  }
)

export const getMenu = () => api.get('/menu')

export const submitOrder = (orderData) => api.post('/orders', orderData)

export const simulatePayment = (paymentData) => api.post('/payments', paymentData)

export const getOrderStatus = (orderId) => api.get(`/orders/${orderId}`)

export const confirmPickup = (orderId) => api.post(`/orders/${orderId}/pickup`)

export default api
