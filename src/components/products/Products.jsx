import { useState } from 'react'
import UseProducts from '../../hooks/UseProducts'
import { Alert, Box, CircularProgress, FormControl, InputLabel, MenuItem, Pagination, Select, Typography } from '@mui/material';
import ProductCard from './ProductCard';
import { useTranslation } from 'react-i18next';
import ProductFilters from './ProductFilters';
export default function Products() {
    const { t } = useTranslation();
    const [page, setPage] = useState(1);
    const [sort, setSort] = useState('default');
    const [filters, setFilters] = useState({});
   const {data , isPending , isError} = UseProducts({
    page,
    ...filters,
    sortBy:sort == 'default' ? undefined : sort.startsWith('price') ? 'price' : sort.startsWith('name') ? 'name' : 'rate',
    ascending:sort == 'default' ? undefined : sort.endsWith('Asc')
   });

  return (
   <>

    <Box>
         <Typography variant='h5' component={'h2'} sx={{mb:4 , mt:4}}>{t("products.products")}</Typography> 
         <ProductFilters onApply={(values)=>{
            setFilters(values);
            setPage(1);
         }} />
         <FormControl sx={{minWidth:220, mb:3}}>
          <InputLabel id='products-sort-label'>{t('products.sortBy')}</InputLabel>
          <Select labelId='products-sort-label' value={sort} label={t('products.sortBy')} onChange={(event)=>{
            setSort(event.target.value);
            setPage(1);
          }}>
            <MenuItem value='default'>{t('products.defaultSort')}</MenuItem>
            <MenuItem value='priceAsc'>{t('products.priceLowToHigh')}</MenuItem>
            <MenuItem value='priceDesc'>{t('products.priceHighToLow')}</MenuItem>
            <MenuItem value='nameAsc'>{t('products.nameAToZ')}</MenuItem>
            <MenuItem value='nameDesc'>{t('products.nameZToA')}</MenuItem>
            <MenuItem value='rateDesc'>{t('products.highestRated')}</MenuItem>
            <MenuItem value='rateAsc'>{t('products.lowestRated')}</MenuItem>
          </Select>
         </FormControl>
         {isPending ? <CircularProgress /> : isError ? <Alert severity='error'>{t('home.loadProductsError')}</Alert> : data.data.length == 0 ? <Alert severity='info'>{t('products.noProductsFound')}</Alert> : <>
         <Box sx={{display:'grid' , gap:2 , gridTemplateColumns:{
          xs:'repeat(2,1fr)',
          sm:'repeat(3,1fr)',
          md:'repeat(4,1fr)'
         }}}>
             {data.data.map((product)=>
                <ProductCard key={product.id} product={product} />
             )}
         </Box>
         <Pagination
          color='primary'
          sx={{
            my:4,
            '& .MuiPagination-ul':{justifyContent:'center', rowGap:1},
            '& .MuiPaginationItem-root':{
              color:'primary.main',
              '&.Mui-selected, &.Mui-selected:hover':{bgcolor:'primary.main', color:'primary.contrastText'}
            }
          }}
          count={Math.ceil(data.totalCount / data.limit)}
          page={data.page}
          onChange={(event, value)=>setPage(value)}
          aria-label={t('products.pagination')}
          getItemAriaLabel={(type, value)=>type == 'page' ? t('products.goToPage', {page:value}) : t(`products.${type}Page`)}
         />
         </>}
    </Box>
   
   
   </>
  )
}
