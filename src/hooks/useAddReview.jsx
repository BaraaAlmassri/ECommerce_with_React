import { useMutation, useQueryClient } from '@tanstack/react-query'
import authAxiosInstance from '../api/authAxiosInstance'

export default function useAddReview(productId) {
    const queryClient = useQueryClient();

    const addReview = async (values)=>{
        const response = await authAxiosInstance.post(`/Products/${productId}/reviews`, values);
        return response.data;
    }

    return useMutation({
        mutationFn:addReview,
        onSuccess:()=>{
            return Promise.all([
                queryClient.invalidateQueries({queryKey:['product', productId]}),
                queryClient.invalidateQueries({queryKey:['home']}),
                queryClient.invalidateQueries({queryKey:['products']}),
                queryClient.invalidateQueries({queryKey:['productsByCategory']})
            ]);
        }
    })
}
