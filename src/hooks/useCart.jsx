import React from 'react'
import { useAuthStore } from '../store/useAuthStore'
import authAxiosInstance from '../api/authAxiosInstance';
import { useQuery } from '@tanstack/react-query';
import { useLangStore } from '../store/langStore';

export default function useCart() {
  const lang = useLangStore((state)=> state.language)
    const token = useAuthStore((state)=> state.token); 
    const getCart =  async ()=>{
        const response = await authAxiosInstance.get(`/Carts`) ; 
        return response.data;
    }
  return useQuery({
    queryKey:["cart" , lang],
    queryFn:getCart,
    enabled: !!token , 
    staleTime : 1000 * 60 * 5
  })
}
