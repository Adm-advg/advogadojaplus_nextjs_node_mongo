import axios from 'axios';
const api=axios.create({baseURL:'/api/auth',withCredentials:true,timeout:15000});
export default api;
export function errorMessage(e:unknown){return axios.isAxiosError(e)?e.response?.data?.message || 'Não foi possível conectar à API.':e instanceof Error?e.message:'Erro inesperado.';}
