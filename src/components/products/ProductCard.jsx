import { Box, Card, CardActionArea, CardContent, Chip, Rating, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ShopImage from '../common/ShopImage'

export default function ProductCard({product}) {
  const {t} = useTranslation();
  return (
     <Card sx={{height:'100%', minWidth:0, border:1, borderColor:'divider', boxShadow:'0 4px 18px rgba(0,0,0,0.035)', transition:'transform 200ms ease, box-shadow 200ms ease', '&:hover':{transform:'translateY(-4px)', boxShadow:'0 10px 28px rgba(0,0,0,0.1)'}}}>
        <CardActionArea component={Link} to={`/products/${product.id}`} sx={{height:'100%', display:'flex', flexDirection:'column', alignItems:'stretch', justifyContent:'flex-start'}}>
            <Box sx={{
                position:'relative',
                '& > .MuiBox-root':{p:{xs:2, sm:3}},
                '& img':{p:0, width:'auto', height:'auto', maxWidth:'100%', maxHeight:'100%', borderRadius:'12px'}
            }}>
                <ShopImage key={product.image} image={product.image} alt={product.name} />
                {product.discount > 0 && <Chip label={`-${product.discount}%`} color='secondary' size='small' sx={{position:'absolute', top:12, insetInlineStart:12, fontWeight:700}} />}
            </Box>
            <CardContent sx={{p:{xs:1.5, sm:2.5}, display:'flex', flexDirection:'column', flex:1, gap:1}}>
                <Typography sx={{fontWeight:600, fontSize:{xs:13, sm:15}, lineHeight:1.6, height:'3.2em', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', overflowWrap:'anywhere'}}>{product.name}</Typography>
                <Box sx={{display:'flex', alignItems:'center', flexWrap:'wrap', gap:0.5, minHeight:24}}>
                    <Rating value={product.rate} readOnly size='small' sx={{fontSize:{xs:15, sm:18}, color:'warning.main'}} />
                    {product.reviewsCount != null && <Typography variant='caption' color='text.secondary'>({product.reviewsCount} {t('products.reviews')})</Typography>}
                </Box>
                <Box sx={{mt:'auto', pt:0.5, display:'flex', alignItems:'baseline', flexWrap:'wrap', gap:1}}>
                    <Typography variant='h6' color='primary' sx={{fontSize:{xs:17, sm:22}}}>${product.discount > 0 ? product.finalPrice : product.price}</Typography>
                    {product.discount > 0 && <Typography variant='body2' color='text.secondary' sx={{textDecoration:'line-through'}}>${product.price}</Typography>}
                </Box>
            </CardContent>
        </CardActionArea>
     </Card>
  )
}
