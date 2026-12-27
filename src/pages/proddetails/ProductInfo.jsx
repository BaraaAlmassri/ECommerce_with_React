import { Box, Button, Chip, Divider, Paper, Rating, Typography } from '@mui/material'
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined'
import { useTranslation } from 'react-i18next'

export default function ProductInfo({product, inStock, addToCartPending, onAddToCart}) {
    const {t} = useTranslation();

    return (
        <Paper elevation={0} sx={{p:{xs:2.5, sm:3.5}, border:1, borderColor:'divider', minWidth:0, boxShadow:'0 4px 18px rgba(0,0,0,0.035)'}}>
            <Chip label={inStock ? t('products.inStock') : t('products.outStock')} color={inStock ? 'success' : 'error'} size='small' variant='outlined' sx={{fontWeight:600, mb:2}} />
            <Typography component='h1' variant='h4' sx={{fontWeight:700, fontSize:{xs:25, sm:30, lg:34}, lineHeight:1.4, overflowWrap:'anywhere'}}>{product.name}</Typography>
            <Box sx={{display:'flex', alignItems:'center', flexWrap:'wrap', gap:1, mt:1.5, mb:3}}>
                <Rating value={product.rate} precision={0.5} readOnly sx={{color:'warning.main'}} />
                <Typography variant='body2' sx={{fontWeight:600}}>{product.rate}</Typography>
                <Typography variant='body2' color='text.secondary'>({product.reviews.length} {t('products.reviews')})</Typography>
            </Box>
            <Box sx={{p:2.5, bgcolor:'background.section', borderRadius:0.75, display:'flex', alignItems:'center', flexWrap:'wrap', gap:1.5}}>
                <Typography variant='h4' color='primary' sx={{fontWeight:700}}>${product.discount > 0 ? product.finalPrice : product.price}</Typography>
                {product.discount > 0 && <>
                    <Typography color='text.secondary' sx={{textDecoration:'line-through'}}>${product.price}</Typography>
                    <Chip label={`-${product.discount}%`} color='secondary' size='small' sx={{fontWeight:700}} />
                </>}
            </Box>
            <Divider sx={{my:3}} />
            <Typography component='h2' variant='subtitle1' sx={{fontWeight:700, mb:1}}>{t('products.description')}</Typography>
            <Typography color='text.secondary' sx={{lineHeight:1.9, overflowWrap:'anywhere', whiteSpace:'pre-line'}}>{product.description}</Typography>
            <Button variant='contained' fullWidth size='large' disabled={!inStock || addToCartPending} onClick={onAddToCart} sx={{mt:3, py:1.5, gap:1, '&:hover':{boxShadow:2}}}>
                <AddShoppingCartOutlinedIcon />
                {addToCartPending ? t('products.adding...') : t('products.addToCart')}
            </Button>
        </Paper>
    )
}
