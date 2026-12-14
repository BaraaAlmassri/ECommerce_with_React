import { Card, CardActionArea, CardContent, CardMedia, Chip, Rating, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function ProductCard({product}) {
  const {t} = useTranslation();
  return (
    <>
     <Card>
        <CardActionArea component={Link} to={`/products/${product.id}`}> 
            <CardMedia component={'img'}  image={product.image}/>
            <CardContent >
                <Typography >{product.name}</Typography>
                <Rating value={product.rate} readOnly></Rating>
                {product.reviewsCount != null && <Typography>{product.reviewsCount} {t('products.reviews')}</Typography>}
                {product.discount > 0 && <>
                    <Chip label={`${product.discount}%`} color='primary' size='small' />
                    <Typography sx={{textDecoration:'line-through'}}>${product.price}</Typography>
                </>}
                <Typography variant='h6' color='primary'>${product.discount > 0 ? product.finalPrice : product.price}</Typography>
            </CardContent>
        </CardActionArea>
     </Card>
    
    </>
  )
}
