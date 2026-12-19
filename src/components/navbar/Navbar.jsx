import { AppBar, Box, Button, Container, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import { Link, NavLink } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'
import { useThemeStore } from '../../store/themeStore'
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useLangStore } from '../../store/langStore'
import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LanguageIcon from '@mui/icons-material/Language';

export default function Navbar() {
  const queryClient = useQueryClient();
    const { t } = useTranslation();
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state)=> state.logout)
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const toggleLang = useLangStore ((state)=>state.toggleLang)


  return (
    <AppBar position='static' elevation={0} sx={{bgcolor:'background.paper', color:'text.primary', borderBottom:1, borderColor:'divider'}}>
      <Container maxWidth={false} sx={{maxWidth:1440}}>
      <Toolbar disableGutters sx={{gap:{xs:1, sm:2}, py:1.5, flexWrap:'wrap'}}>
        <Typography variant='h5' component={Link} to='/' sx={{textDecoration:'none', color:'primary.main', display:'flex', alignItems:'center', gap:1, fontWeight:700, letterSpacing:'-0.04em', marginInlineEnd:'auto'}}>
          <ShoppingBagOutlinedIcon />
          KaShop
        </Typography>


        <Tooltip title={mode == 'light' ? t('nav.darkMode') : t('nav.lightMode')}>

        <IconButton onClick={toggleMode} color='primary' aria-label={mode == 'light' ? t('nav.darkMode') : t('nav.lightMode')}>
              {mode == "light" ?  <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
</Tooltip>
    
   <Button startIcon={<LanguageIcon />} onClick={toggleLang} sx={{gap:0.5}}>
               {t("nav.switchLanguage")}
   </Button>


        <Box   sx={{
    display: "flex",
    alignItems: "center",
    gap:0.5,
    flexWrap:'wrap',
    justifyContent:{xs:'center', md:'flex-end'},
    width:{xs:'100%', md:'auto'},
    '& .active':{bgcolor:'background.section', color:'primary.main'},
    '& .MuiButton-root':{fontSize:{xs:12, sm:14}, px:{xs:1, sm:1.5}}
  }}>
          <Button color='inherit' component={NavLink} end to='/'> {t("nav.home")} </Button>
          <Button color='inherit' component={NavLink} to='/Cart' startIcon={<ShoppingCartOutlinedIcon />} sx={{gap:0.5}}>{t("nav.myCart")} </Button>

          {token ? <>
          <Button color='inherit' component={NavLink} to='/profile'>{t("nav.myProfile")}</Button>
          <Button color='inherit'  onClick={()=>logout(queryClient)}> {t("nav.logout")}</Button>
          </> : <>    <Button color='inherit' component={NavLink} to='/login'>{t("nav.login")} </Button>
          <Button variant='contained' component={NavLink} to='/register'> {t("nav.register")} </Button></>}
       
          
        </Box>
      </Toolbar>
      </Container>
    </AppBar>
  )
}
