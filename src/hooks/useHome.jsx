import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../api/axiosInstance'
import { useLangStore } from '../store/langStore'

export default function useHome() {
    const lang = useLangStore((state)=> state.language)

    const getHome = async ()=>{
        const response = await axiosInstance.get('/Home')
        return response.data.response;
    }

    return useQuery({
        queryKey:['home', lang],
        queryFn:getHome,
        staleTime: 1000 * 60 * 5
    })
}
