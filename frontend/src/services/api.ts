import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // O endereço do NestJS
});

export default api;