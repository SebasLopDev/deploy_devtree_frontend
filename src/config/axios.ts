import axios from 'axios'

//crear una instancia de axios
const api=axios.create({
    baseURL:import.meta.env.VITE_API_URL
})

//Request Interceptor 
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem('AUTH_TOKEN')
    if(token){
        //Le inyecta de forma automatica el Bearer a TODO lo que se envia
        config.headers.Authorization=`Bearer ${token}`
    }
    return config
})

export default api