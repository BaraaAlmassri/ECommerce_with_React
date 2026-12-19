import { Box, Button, Typography } from '@mui/material'
import ProductCard from './ProductCard'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function ProductSection({title, products, categoryId}) {
    const {t} = useTranslation();
    if (products.length == 0) return null;

    return (
        <Box component='section' sx={{mt:{xs:3, md:5}, p:{xs:2, sm:3, md:4}, borderRadius:1, minWidth:0}}>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:2, mb:3}}>
                <Typography variant='h5' component={'h2'} sx={{fontSize:{xs:21, md:28}}}>{title}</Typography>
                {categoryId && <Button component={Link} to={`/products/category/${categoryId}`} endIcon={<ArrowForwardIcon sx={(theme)=>({transform:theme.direction == 'rtl' ? 'rotate(180deg)' : 'none'})} />} sx={{flexShrink:0, whiteSpace:'nowrap', gap:0.5}}>{t('home.viewAll')}</Button>}
            </Box>
            <Box sx={{display:'grid', gap:{xs:1.5, sm:2, md:3}, gridTemplateColumns:{
                xs:'repeat(2,minmax(0,1fr))',
                sm:'repeat(3,minmax(0,1fr))',
                md:'repeat(4,minmax(0,1fr))'
            }}}>
                {products.map((product)=>
                    <ProductCard key={product.id} product={product} />
                )}
            </Box>
        </Box>
    )
}
