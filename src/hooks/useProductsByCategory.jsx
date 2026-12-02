import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../api/axiosInstance'
import { useLangStore } from '../store/langStore'

export default function useProductsByCategory(categoryId) {
    const lang = useLangStore((state)=> state.language)

    const getProductsByCategory = async ()=>{
        const response = await axiosInstance.get(`/Products/category/${categoryId}`)
        return response.data.response;
    }

    return useQuery({
        queryKey:['productsByCategory', categoryId, lang],
        queryFn:getProductsByCategory,
        staleTime: 1000 * 60 * 5
    })
}
