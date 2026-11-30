import React from 'react'
import useProfile from '../../hooks/useProfile'
import { Alert, CircularProgress } from '@mui/material';

export default function ProfileOrders() {
    const {data , isPending , isError} = useProfile();
    if (isPending) return <CircularProgress></CircularProgress>

    if (isError) return <Alert >Error</Alert>

    console.log(data);
  return (
    <div>ProfileOrders</div>
  )
}
