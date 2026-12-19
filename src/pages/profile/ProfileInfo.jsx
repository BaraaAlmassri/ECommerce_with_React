import { Alert, Box, CircularProgress, Typography } from '@mui/material'
import useProfile from '../../hooks/useProfile'

export default function ProfileInfo() {
  const {data, isPending, isError} = useProfile();

  if (isPending) return <CircularProgress></CircularProgress>
  if (isError) return <Alert severity='error'>Failed to load profile</Alert>

  return (
    <Box sx={{p:3}}>
      <Typography variant='h5' component={'h1'} sx={{mb:2}}>My Profile</Typography>
      <Typography>Full Name: {data.fullName}</Typography>
      <Typography>Email: {data.email}</Typography>
      <Typography>Phone Number: {data.phoneNumber}</Typography>
      <Typography>City: {data.city ?? 'Not provided'}</Typography>
    </Box>
  )
}
