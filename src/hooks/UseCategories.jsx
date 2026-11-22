import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useLangStore } from '../store/langStore';

export const UseCategories = ()=>{

    const lang = useLangStore((state)=> state.language)
    const getCategories = async ()=>{
        
            const response  = await axiosInstance.get('/Categories') 

            return response.data.response.data;
        
    }


return useQuery({
    queryKey:["Categories" , lang],
    queryFn:getCategories,
    staleTime: 1000 * 60 *5
});


}