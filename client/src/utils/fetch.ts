import axios from 'axios'

let hostUrl = ''

export function setHostUrl(url: string) {
  hostUrl = url
}

export async function get(path: string, params?: any): Promise<any> {
  const fullUrl = path.startsWith('http') ? path : `${hostUrl}${path}`
  try {
    const response = await axios.get(fullUrl, { params, withCredentials: true })
    return response.data
  } catch (error: any) {
    if (error.code === 'ERR_CANCELED') {
      return null
    }
    throw error.response?.data || error.message
  }
}

export async function post(path: string, data?: any): Promise<any> {
  const fullUrl = path.startsWith('http') ? path : `${hostUrl}${path}`
  try {
    const response = await axios.post(fullUrl, data, { withCredentials: true })
    return response.data
  } catch (error: any) {
    if (error.code === 'ERR_CANCELED') {
      return null
    }
    throw error.response?.data || error.message
  }
}

export default async function fetch(path: string, data?: any, method: string = 'POST'): Promise<any> {
  if (method === 'GET') {
    return get(path, data)
  }
  return post(path, data)
}