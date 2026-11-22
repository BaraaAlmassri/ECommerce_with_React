import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import axiosInstance from '../api/axiosInstance'
import { useLangStore } from '../store/langStore'

export default function UseProducts() {
const lang = useLangStore((state)=> state.language)
    const getProducts = async ()=>{
           const response = await axiosInstance.get(`/Products`) 
           return response.data.response.data
    }


 return useQuery({
    queryKey:["products" , lang],
    queryFn:getProducts,
    staleTime: 1000 * 60 * 5
 })
}
