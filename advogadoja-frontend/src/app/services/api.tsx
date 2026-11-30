import axios from 'axios';
const api = axios.create({baseURL:process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002', timeout:15000, withCredentials:true});
export function apiError(error:unknown){return axios.isAxiosError(error) ? (error.response?.data?.message || 'Não foi possível conectar à API.') : error instanceof Error ? error.message : 'Erro inesperado.';}
export default api;
