import axios from "axios";

const axiosInstence = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true, //By adding this field browser will send the cookies to the server every time automatically
});

export default axiosInstence;
