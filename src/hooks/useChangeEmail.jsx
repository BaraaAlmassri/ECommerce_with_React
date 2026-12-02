import { useMutation } from '@tanstack/react-query'
import authAxiosInstance from '../api/authAxiosInstance'

export default function useChangeEmail() {
    const changeEmail = async (values)=>{
        const response = await authAxiosInstance.patch('/Profile/change-email', values);
        return response.data;
    }

    return useMutation({
        mutationFn:changeEmail
    })
}
