import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useLangStore } from '../../store/langStore'
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';

export default function Navbar() {
  const queryClient = useQueryClient();
    const { t } = useTranslation();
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
               {t("nav.switchLanguage")}
   </Button>


        <Box   sx={{
    display: "flex",
    alignItems: "center",
    marginInlineStart: "auto"
  }}>
          <Button color='inherit' component={Link} to ='/'> {t("nav.home")} </Button>
          <Button color='inherit' component={Link} to ='/Cart'>{t("nav.myCart")} </Button>

          {token ? <>
          <Button color='inherit' component={Link} to='/profile'>{t("nav.myProfile")}</Button>
          <Button color='inherit'  onClick={()=>logout(queryClient)}> {t("nav.logout")}</Button>
          </> : <>    <Button color='inherit'  component={Link} to ='/login'>{t("nav.login")} </Button>
          <Button color='inherit'  component={Link} to ='/register'> {t("nav.register")} </Button></>}
       
          
        </Box>
      </Toolbar>
    </AppBar>
  )
}
