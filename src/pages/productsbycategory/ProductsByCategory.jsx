import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import useProductsByCategory from '../../hooks/useProductsByCategory'
import ProductCard from '../../components/products/ProductCard'
import { UseCategories } from '../../hooks/UseCategories'
import CategoryHeader from '../../components/category/CategoryHeader'
import { useTranslation } from 'react-i18next'

export default function ProductsByCategory() {
    const {t} = useTranslation();
    const { categoryId } = useParams();
    const { data, isPending, isError } = useProductsByCategory(categoryId);
    const { data:categories } = UseCategories();
    const category = categories?.find((category)=> category.id == categoryId);

    return (
        <Container component='main' maxWidth={false} sx={{maxWidth:1440, py:{xs:3, md:5}, px:{xs:2, sm:3, lg:4}, minHeight:'60vh'}}>
            <CategoryHeader category={category} productsCount={data?.length} />
            {isPending ? <Box sx={{display:'flex', justifyContent:'center', py:8}}><CircularProgress aria-label={t('products.loadingProducts')} /></Box>
            : isError ? <Alert severity='error'>{t('products.loadCategoryProductsError')}</Alert>
            : data.length == 0 ? <Alert severity='info'>{t('products.noCategoryProducts')}</Alert>
            : <>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:2, flexWrap:'wrap', bgcolor:'background.paper', border:1, borderColor:'divider', borderRadius:1, px:{xs:2, sm:3}, py:2, mb:3}}>
                <Typography variant='h6' component='h2' sx={{fontSize:{xs:18, sm:20}}}>{t('products.products')}</Typography>
                <Typography variant='body2' color='text.secondary'>{t('products.resultsCount', {count:data.length})}</Typography>
            </Box>
            <Box sx={{display:'grid', gap:{xs:2, md:3}, gridTemplateColumns:{
                xs:'repeat(2,minmax(0,1fr))',
                sm:'repeat(2,minmax(0,1fr))',
                md:'repeat(3,minmax(0,1fr))',
                lg:'repeat(4,minmax(0,1fr))'
            }, '@media (max-width:374px)':{gridTemplateColumns:'minmax(0,1fr)'}}}>
                {data.map((product)=>
                    <ProductCard key={product.id} product={product} />
                )}
            </Box>
            </>}
        </Container>
    )
}
