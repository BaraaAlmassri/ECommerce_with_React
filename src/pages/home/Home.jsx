import HomeCategories from '../../components/category/HomeCategories'
import CategorySections from '../../components/category/CategorySections'
import Products from '../../components/products/Products'
import { useAuthStore } from '../../store/useAuthStore'
import { Alert, CircularProgress } from '@mui/material'
import useHome from '../../hooks/useHome'
import Banners from '../../components/banners/Banners'
import ProductSection from '../../components/products/ProductSection'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const {t} = useTranslation();
  const token = useAuthStore((state) => state.token)
  const {data, isPending, isError} = useHome();
  return (
    <>
    {isPending ? <CircularProgress /> : isError ? <Alert severity='error'>Failed to load banners</Alert> : <>
      <Banners banners={data.banners} />
      <HomeCategories categories={data.categories} />
      <ProductSection title={t('home.deals')} products={data.deals} />
      <ProductSection title={t('home.newArrivals')} products={data.newArrivals} />
      <ProductSection title={t('home.bestSellers')} products={data.bestSellers} />
      <ProductSection title={t('home.topRated')} products={data.topRated} />
      <CategorySections categorySections={data.categorySections} />
    </>}
    {token? <Alert severity='success'> Welcome Back !</Alert> : ''}
    <Products />
    </>
  )
}
