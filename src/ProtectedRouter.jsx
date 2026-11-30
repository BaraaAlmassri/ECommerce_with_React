import React from 'react'

import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';

export default function ProtectedRouter() {
    const token = useAuthStore((state)=> state.token)

    if (!token){
      return <Navigate to='/login' />
    }

    return <Outlet />
 
}
