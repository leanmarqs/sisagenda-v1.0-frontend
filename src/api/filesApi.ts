import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000'
})

export const uploadFile = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

  return response.data
}

export const listFiles = async () => {
  const response = await api.get('/files/list')
  return response.data
}
