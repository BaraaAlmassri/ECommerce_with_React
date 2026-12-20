import { Box, Breadcrumbs, Button, Link as MuiLink, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function CartHeader({itemCount}) {
    const {t} = useTranslation();

    return (
        <Box sx={{mb:{xs:3, md:4}}}>
            <Breadcrumbs aria-label={t('products.breadcrumbs')} sx={{mb:3, fontSize:14}}>
                <MuiLink component={Link} to='/' color='text.secondary' underline='hover'>{t('nav.home')}</MuiLink>
                <Typography variant='body2' color='text.primary' aria-current='page'>{t('nav.myCart')}</Typography>
            </Breadcrumbs>
            <Box sx={{display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:2}}>
                <Box>
                    <Typography component='h1' variant='h4' sx={{fontWeight:700, fontSize:{xs:28, md:36}}}>{t('nav.myCart')}</Typography>
                    {itemCount != null && <Typography color='text.secondary' sx={{mt:1}}>{t('cart.itemsCount', {count:itemCount})}</Typography>}
                </Box>
                <Button component={Link} to='/' endIcon={<ArrowForwardIcon sx={(theme)=>({transform:theme.direction == 'rtl' ? 'rotate(180deg)' : 'none'})} />} sx={{gap:1}}>{t('cart.continueShopping')}</Button>
            </Box>
        </Box>
    )
}
