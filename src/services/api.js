import axios from 'axios';

// `npm run dev` sends /subs to the Vite server, which proxies to VITE_API_BASE_URL.
// That avoids a browser CORS block. A production build calls the API URL directly.
const baseURL = import.meta.env.DEV ? '' : import.meta.env.VITE_API_BASE_URL;

if (!import.meta.env.VITE_API_BASE_URL) {
  console.warn('VITE_API_BASE_URL is missing. Add it to the .env file.');
}

// Every API call goes through this client so the backend URL lives in one place.
const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

export default api;
