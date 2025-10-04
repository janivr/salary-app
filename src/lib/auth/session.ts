
let tokenMemory: string | null = null
export function setToken(token: string | null){
  tokenMemory = token
  if(token){ try{ sessionStorage.setItem('auth_token', token) }catch{} }
  else { try{ sessionStorage.removeItem('auth_token') }catch{} }
}
export function getToken(): string | null {
  if(tokenMemory) return tokenMemory
  try{ const t = sessionStorage.getItem('auth_token'); tokenMemory = t; return t }catch{ return null }
}
export function clearToken(){ setToken(null) }
