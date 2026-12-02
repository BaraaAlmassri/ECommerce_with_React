import { useMutation } from '@tanstack/react-query'
import authAxiosInstance from '../api/authAxiosInstance'

export default function useChangePassword() {
    const changePassword = async (values)=>{
        const response = await authAxiosInstance.patch('/Profile/change-password', values);
        return response.data;
    }

    return useMutation({
        mutationFn:changePassword
    })
}
