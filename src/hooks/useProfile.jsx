import authAxiosInstance from '../api/authAxiosInstance'
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';

export default function useProfile() {
    const token = useAuthStore((state)=> state.token);

    const getProfile =  async()=>{
        const response = await authAxiosInstance.get ("/Profile");
        console.log(response.data);
        return response.data;
    }

return useQuery({
    queryKey:['profile', token],
    queryFn:getProfile,
    enabled: !!token,
    staleTime:1000*60*5
})

}
