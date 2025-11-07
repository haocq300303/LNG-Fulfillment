import apiClient from "./apiClient"

const login = (username, password) => {
    return apiClient.post('/api/auth/login',{username, password})
}
const logout = (username)=> {
    return apiClient.post('api/auth/logout',{username})
}
export {
    login,
    logout
}