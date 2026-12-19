import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../api/axiosInstance'
import { useLangStore } from '../store/langStore'

export default function UseProducts({page, limit, sortBy, ascending, search, categoryId, minPrice, maxPrice, minRate, maxRate}) {
const lang = useLangStore((state)=> state.language)
    const getProducts = async ()=>{
           const response = await axiosInstance.get(`/Products`, {
            params:{
                page, limit, sortBy, ascending,
                search:search === '' ? undefined : search,
                categoryId:categoryId === '' ? undefined : categoryId,
                minPrice:minPrice === '' ? undefined : minPrice,
                maxPrice:maxPrice === '' ? undefined : maxPrice,
                minRate:minRate === '' ? undefined : minRate,
                maxRate:maxRate === '' ? undefined : maxRate
            }
           })
           return response.data.response
    }


 return useQuery({
    queryKey:["products" , lang, page, limit, sortBy, ascending, search, categoryId, minPrice, maxPrice, minRate, maxRate],
    queryFn:getProducts,
    staleTime: 1000 * 60 * 5
 })
}
