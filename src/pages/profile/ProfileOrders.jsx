import useProfile from '../../hooks/useProfile'
import { Alert, Box, CircularProgress, Paper, Typography } from '@mui/material';

export default function ProfileOrders() {
    const {data , isPending , isError} = useProfile();
    if (isPending) return <CircularProgress></CircularProgress>

    if (isError) return <Alert severity='error'>Failed to load profile orders</Alert>

    if (data.orders.length == 0) return <Alert severity='info'>No orders found</Alert>

  return (
    <Box sx={{p:3}}>
      <Typography variant='h5' component={'h1'} sx={{mb:2}}>My Orders</Typography>
      {data.orders.map((order)=>
        <Paper key={order.id} sx={{p:2, mb:2}}>
          <Typography>Order ID: {order.id}</Typography>
          <Typography>Amount Paid: ${order.amountPaid}</Typography>
          <Typography>Payment Status: {order.paymentStatus ?? 'Not available'}</Typography>
          <Typography>Order Status: {order.status}</Typography>
          <Typography>Order Date: {new Date(order.orderDate).toLocaleDateString()}</Typography>
        </Paper>
      )}
    </Box>
  )
}
