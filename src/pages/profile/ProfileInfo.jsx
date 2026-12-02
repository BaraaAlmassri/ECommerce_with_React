import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import useProfile from '../../hooks/useProfile'
import { useState } from 'react'
import EditProfileDialog from '../../components/profile/EditProfileDialog'
import ChangeEmailDialog from '../../components/profile/ChangeEmailDialog'
import ChangePasswordDialog from '../../components/profile/ChangePasswordDialog'

export default function ProfileInfo() {
  const [open, setOpen] = useState(false);
  const [changeEmailOpen, setChangeEmailOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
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
      <Button variant='contained' sx={{mt:2}} onClick={()=>setOpen(true)}>Edit Profile</Button>
      <Button variant='outlined' sx={{mt:2, ml:2}} onClick={()=>setChangeEmailOpen(true)}>Change Email</Button>
      <Button variant='outlined' sx={{mt:2, ml:2}} onClick={()=>setChangePasswordOpen(true)}>Change Password</Button>
      {open && <EditProfileDialog profile={data} onClose={()=>setOpen(false)} />}
      {changeEmailOpen && <ChangeEmailDialog email={data.email} onClose={()=>setChangeEmailOpen(false)} />}
      {changePasswordOpen && <ChangePasswordDialog onClose={()=>setChangePasswordOpen(false)} />}
    </Box>
  )
}
