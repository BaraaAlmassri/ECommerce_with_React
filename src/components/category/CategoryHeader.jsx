import { Box, Breadcrumbs, Chip, Link as MuiLink, Typography } from '@mui/material'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function CategoryHeader({category, productsCount}) {
    const {t} = useTranslation();

    return (
        <>
            <Breadcrumbs aria-label={t('products.breadcrumbs')} sx={{mb:3, fontSize:14, overflowWrap:'anywhere'}}>
                <MuiLink component={Link} to='/' underline='hover' color='text.secondary'>{t('nav.home')}</MuiLink>
                <Typography variant='body2' color='text.secondary'>{t('home.categories')}</Typography>
                <Typography variant='body2' color='text.primary' aria-current='page'>{category ? category.name : t('products.productsByCategory')}</Typography>
            </Breadcrumbs>
            <Box component='header' sx={{bgcolor:'background.section', border:1, borderColor:'divider', borderRadius:1, p:{xs:3, sm:4, md:5}, display:'flex', alignItems:'center', gap:{xs:2, sm:3}, mb:{xs:3, md:4}}}>
                <Box sx={{display:{xs:'none', sm:'flex'}, alignItems:'center', justifyContent:'center', width:64, height:64, flexShrink:0, borderRadius:1, bgcolor:'background.paper', color:'primary.main'}}>
                    <CategoryOutlinedIcon sx={{fontSize:32}} />
                </Box>
                <Box sx={{minWidth:0}}>
                    <Typography variant='overline' color='primary' sx={{fontWeight:600, letterSpacing:1}}>{t('home.categories')}</Typography>
                    <Typography variant='h4' component='h1' sx={{fontWeight:700, fontSize:{xs:26, sm:34, md:40}, lineHeight:1.3, overflowWrap:'anywhere'}}>
                        {category ? t('products.categoryTitle', {name:category.name}) : t('products.productsByCategory')}
                    </Typography>
                    {productsCount != null && <Chip label={`${productsCount} ${t('products.products')}`} size='small' sx={{mt:2, bgcolor:'background.paper', color:'text.secondary'}} />}
                </Box>
            </Box>
        </>
    )
}
