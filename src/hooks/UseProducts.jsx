import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../api/axiosInstance'
import { useLangStore } from '../store/langStore'

export default function UseProducts({page, limit, sortBy, ascending}) {
const lang = useLangStore((state)=> state.language)
    const getProducts = async ()=>{
           const response = await axiosInstance.get(`/Products`, {
            params:{page, limit, sortBy, ascending}
           })
           return response.data.response
    }


 return useQuery({
    queryKey:["products" , lang, page, limit, sortBy, ascending],
    queryFn:getProducts,
    staleTime: 1000 * 60 * 5
 })
}
