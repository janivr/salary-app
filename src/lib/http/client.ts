
import axios from 'axios'
import { getToken, clearToken } from '../auth/session'
const baseURL = (import.meta as any).env?.VITE_API_URL || ''
export const http = axios.create({ baseURL, withCredentials: true, headers: { 'Content-Type': 'application/json' } })
http.interceptors.request.use((config)=>{
  const token = getToken()
  if(token){
    config.headers = config.headers || {}
    ;(config.headers as any)['Authorization'] = `Bearer ${token}`
  }
  return config
})
http.interceptors.response.use((r)=>r, (err)=>{
  if(err?.response?.status===401){ clearToken(); if(!location.pathname.startsWith('/login')) location.assign('/login') }
  return Promise.reject(err)
})
