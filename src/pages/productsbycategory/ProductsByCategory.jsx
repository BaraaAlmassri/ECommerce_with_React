import { Alert, Box, CircularProgress, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import useProductsByCategory from '../../hooks/useProductsByCategory'
import ProductCard from '../../components/products/ProductCard'
import { UseCategories } from '../../hooks/UseCategories'

export default function ProductsByCategory() {
    const { categoryId } = useParams();
    const { data, isPending, isError } = useProductsByCategory(categoryId);
    const { data:categories } = UseCategories();
    const category = categories?.find((category)=> category.id == categoryId);

    if (isPending) return <CircularProgress></CircularProgress>
    if (isError) return <Alert severity='error'>Failed to load category products</Alert>
    if (data.length == 0) return <Alert severity='info'>No products found in this category</Alert>

    return (
        <Box sx={{py:3}}>
            <Typography variant='h5' component={'h1'} sx={{mb:4}}>{category ? `${category.name} Products` : 'Products By Category'}</Typography>
            <Box sx={{display:'grid', gap:2, gridTemplateColumns:{
                xs:'repeat(2,1fr)',
                sm:'repeat(3,1fr)',
                md:'repeat(4,1fr)'
            }}}>
                {data.map((product)=>
                    <ProductCard key={product.id} product={product} />
                )}
            </Box>
        </Box>
    )
}
