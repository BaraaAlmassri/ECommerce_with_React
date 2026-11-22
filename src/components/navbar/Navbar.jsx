import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useLangStore } from '../../store/langStore'


export default function Navbar() {
    
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state)=> state.logout)
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const lang = useLangStore((state)=> state.language);
  const toggleLang = useLangStore ((state)=>state.toggleLang)


  return (
    <AppBar position='static'>
      <Toolbar>
        <Typography variant='h5'  component={Link} to ='/' sx={{textDecoration :'none' , color:'inherit'}}>
          KaShop
        </Typography>


        <Tooltip title = {mode == "light" ?  "DarkMode" : "LightMode"}>

        <IconButton onClick={toggleMode}>
              {mode == "light" ?  <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
</Tooltip>
    
   <Button  sx={{ color: "#FFFFFF !important" }}  onClick={toggleLang}>
              {lang == "en" ? "العربية" : "English"}
   </Button>


        <Box sx={{flexGrow:1}}>
          <Button color='inherit' component={Link} to ='/'> Home </Button>
          <Button color='inherit' component={Link} to ='/Cart'> MyCart </Button>

          {token ? <>
          <Button color='inherit'  onClick={logout}> Logout</Button>
          </> : <>    <Button color='inherit'  component={Link} to ='/login'> Login </Button>
          <Button color='inherit'  component={Link} to ='/register'> Register </Button></>}
       
          
        </Box>
      </Toolbar>
    </AppBar>
  )
}
