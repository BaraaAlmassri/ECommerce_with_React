import { Box, Button, Typography } from '@mui/material'
import ProductCard from './ProductCard'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function ProductSection({title, products, categoryId}) {
    const {t} = useTranslation();
    if (products.length == 0) return null;

    return (
        <Box sx={{mt:4}}>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', mb:4}}>
                <Typography variant='h5' component={'h2'}>{title}</Typography>
                {categoryId && <Button component={Link} to={`/products/category/${categoryId}`}>{t('home.viewAll')}</Button>}
            </Box>
            <Box sx={{display:'grid', gap:2, gridTemplateColumns:{
                xs:'repeat(2,1fr)',
                sm:'repeat(3,1fr)',
                md:'repeat(4,1fr)'
            }}}>
                {products.map((product)=>
                    <ProductCard key={product.id} product={product} />
                )}
            </Box>
        </Box>
    )
}
