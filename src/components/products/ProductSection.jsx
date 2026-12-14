import { Box, Typography } from '@mui/material'
import ProductCard from './ProductCard'

export default function ProductSection({title, products}) {
    if (products.length == 0) return null;

    return (
        <Box sx={{mt:4}}>
            <Typography variant='h5' component={'h2'} sx={{mb:4}}>{title}</Typography>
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
