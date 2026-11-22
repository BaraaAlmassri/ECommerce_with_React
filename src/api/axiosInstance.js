import axios from "axios";
import { useLangStore } from "../store/langStore";

const axiosInstance = axios.create({
    baseURL:import.meta.env.VITE_BASEURL,
  
});

  
axiosInstance.interceptors.request.use((config)=>{
    config.headers["Accept-Language"]= useLangStore.getState().language;
    return config ;
})


export default axiosInstance;