import { Box, Container, Divider, Link as MuiLink, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../../store/useAuthStore'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function Footer() {
  const {t} = useTranslation();
  const token = useAuthStore((state)=> state.token);
  return (
    <Box component='footer' sx={{
      bgcolor:'background.paper', borderTop:1, borderColor:'divider', mt:6,
      '& nav a':{
        display:'flex', alignItems:'center', gap:1, width:'fit-content', maxWidth:'100%',
        color:'text.secondary', textDecoration:'none', fontSize:14, lineHeight:1.8, overflowWrap:'anywhere',
        transition:'color 180ms ease, transform 180ms ease',
        '&:hover':{color:'primary.main', transform:'translateY(-2px)'},
        '&:focus-visible':{outline:'2px solid', outlineColor:'primary.main', outlineOffset:4}
      },
      '& h2':{
        fontWeight:700, mb:2.5,
        '&::after':{content:'""', display:'block', width:28, height:3, bgcolor:'primary.main', borderRadius:1, mt:1.5}
      }
    }}>
      <Container maxWidth={false} sx={{maxWidth:1440, px:{xs:3, sm:3, lg:4}, py:{xs:5, md:8}, display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', sm:'repeat(2,minmax(0,1fr))', md:'1.4fr repeat(3,minmax(0,1fr))'}, gap:{xs:4, sm:5, md:6}}}>
        <Box sx={{minWidth:0}}>
          <Typography component={Link} to='/' variant='h5' sx={{display:'inline-flex', alignItems:'center', gap:1, color:'primary.main', textDecoration:'none', fontWeight:700}}>
            <ShoppingBagOutlinedIcon sx={{fontSize:28}} />KaShop
          </Typography>
          <Typography variant='body2' color='text.secondary' sx={{mt:2, maxWidth:300, lineHeight:1.9}}>{t('footer.description')}</Typography>
          <Typography variant='body2' sx={{mt:2, color:'primary.main', fontWeight:600}}>{t('footer.tagline')}</Typography>
        </Box>
        <Box component='nav' aria-label={t('footer.quickLinks')} sx={{minWidth:0}}>
          <Typography component='h2' variant='subtitle1'>{t('footer.quickLinks')}</Typography>
          <Box sx={{display:'flex', flexDirection:'column', gap:1.5}}>
            <MuiLink component={Link} to='/'>{t('nav.home')}</MuiLink>
            <MuiLink component={Link} to='/Cart'>{t('nav.myCart')}</MuiLink>
          </Box>
        </Box>
        <Box component='nav' aria-label={t('footer.myAccount')} sx={{minWidth:0}}>
          <Typography component='h2' variant='subtitle1'>{t('footer.myAccount')}</Typography>
          <Box sx={{display:'flex', flexDirection:'column', gap:1.5}}>
          {token ? <>
            <MuiLink component={Link} to='/profile'>{t('nav.myProfile')}</MuiLink>
            <MuiLink component={Link} to='/profile/orders'>{t('footer.myOrders')}</MuiLink>
          </> : <>
            <MuiLink component={Link} to='/login'>{t('nav.login')}</MuiLink>
            <MuiLink component={Link} to='/register'>{t('nav.register')}</MuiLink>
            <MuiLink component={Link} to='/code'>{t('footer.forgotPassword')}</MuiLink>
          </>}
          </Box>
        </Box>
        <Box component='nav' aria-label={t('footer.explore')} sx={{minWidth:0}}>
          <Typography component='h2' variant='subtitle1'>{t('footer.explore')}</Typography>
          <Typography variant='body2' color='text.secondary' sx={{lineHeight:1.9, mb:2.5}}>{t('footer.exploreDescription')}</Typography>
          <MuiLink component={Link} to='/' sx={{'&&':{color:'primary.main', fontWeight:600}}}>
            {t('footer.browseStore')}
            <ArrowForwardIcon sx={(theme)=>({fontSize:18, transform:theme.direction == 'rtl' ? 'rotate(180deg)' : 'none'})} />
          </MuiLink>
        </Box>
      </Container>
      <Divider />
      <Box sx={{bgcolor:'background.default'}}>
        <Container maxWidth={false} sx={{maxWidth:1440, px:{xs:3, sm:3, lg:4}, py:2.5}}>
          <Typography variant='caption' color='text.secondary' sx={{display:'block', textAlign:'center'}}>{t('footer.copyright', {year:new Date().getFullYear()})}</Typography>
        </Container>
      </Box>
    </Box>
  )
}
