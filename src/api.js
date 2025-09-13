import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Laravel API base URL
  headers: {
    'Content-Type': 'application/json',
  },
});
// src/api.js
export async function fetchJSON(url) {
  const res = await fetch(`http://localhost:8000/api${url}`);
  if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
  return await res.json();
}

export default api;
