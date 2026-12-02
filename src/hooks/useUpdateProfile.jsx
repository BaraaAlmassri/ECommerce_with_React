import { useMutation, useQueryClient } from '@tanstack/react-query'
import authAxiosInstance from '../api/authAxiosInstance'
import { useAuthStore } from '../store/useAuthStore'

export default function useUpdateProfile() {
    const queryClient = useQueryClient();
    const token = useAuthStore((state)=> state.token);

    const updateProfile = async (values)=>{
        const response = await authAxiosInstance.patch('/Profile', values);
        return response.data;
    }

    return useMutation({
        mutationFn:updateProfile,
        onSuccess:()=>{
            return queryClient.invalidateQueries({queryKey:['profile', token]});
        }
    })
}
