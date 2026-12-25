import axios from "axios";
import Cookies from "js-cookie";

const apiClient = axios.create({
 baseURL: import.meta.env.VITE_API_BASE_URL, 

 headers: {
  "Content-Type": "application/json",
 },
});

apiClient.interceptors.request.use((config) => {
  const isLoginRequest = config.url?.includes("/admin/login");
  
  if (!isLoginRequest) {
    const token = Cookies.get("token");
    const tokenType = Cookies.get("tokenType") || "Bearer";

    if (token) {
      config.headers.Authorization = `${tokenType} ${token}` 
    }
  }
 return config;
});

export default apiClient;
