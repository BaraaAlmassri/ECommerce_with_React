import HomeCategories from '../../components/category/HomeCategories'
import CategorySections from '../../components/category/CategorySections'
import Products from '../../components/products/Products'
import { useAuthStore } from '../../store/useAuthStore'
import { Alert, Box, CircularProgress, Container } from '@mui/material'
import useHome from '../../hooks/useHome'
import Banners from '../../components/banners/Banners'
import ProductSection from '../../components/products/ProductSection'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const {t} = useTranslation();
  const token = useAuthStore((state) => state.token)
  const {data, isPending, isError} = useHome();
  return (
    <Container component='main' maxWidth={false} sx={{maxWidth:1440, py:{xs:3, md:5}, px:{xs:1.5, sm:3, lg:4}, '& > section:nth-of-type(even)':{bgcolor:'background.section'}}}>
    {isPending ? <Box sx={{display:'flex', justifyContent:'center', py:8}}><CircularProgress /></Box> : isError ? <Alert severity='error'>{t('home.loadHomeError')}</Alert> : <>
      <Banners banners={data.banners} />
      <HomeCategories categories={data.categories} />
      <ProductSection title={t('home.deals')} products={data.deals} />
      <ProductSection title={t('home.newArrivals')} products={data.newArrivals} />
      <ProductSection title={t('home.bestSellers')} products={data.bestSellers} />
      <ProductSection title={t('home.topRated')} products={data.topRated} />
      <CategorySections categorySections={data.categorySections} />
    </>}
    {token? <Alert severity='success' sx={{mt:4}}>{t('home.welcomeBack')}</Alert> : ''}
    <Box sx={{mt:5, px:{xs:1, md:4}, minWidth:0}}><Products /></Box>
    </Container>
  )
}
