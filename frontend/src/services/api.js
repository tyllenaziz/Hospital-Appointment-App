import axios from 'axios';

const API = axios.create({
  // Try this one first (your Wi-Fi IP)
  baseURL: 'http://10.16.0.124:5000/api', 
});

export default API;