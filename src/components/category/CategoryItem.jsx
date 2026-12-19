import { Box, Card, CardActionArea, CardContent, Chip, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ShopImage from '../common/ShopImage'

export default function CategoryItem({category}) {
  const {t} = useTranslation();
  return (
    <Card sx={{height:'100%', minWidth:0, border:1, borderColor:'divider', boxShadow:'0 4px 20px rgba(0,0,0,0.04)', '&:hover img':{transform:'scale(1.04)'}}}>
        <CardActionArea component={Link} to={`/products/category/${category.id}`} sx={{height:'100%'}}>
        <ShopImage key={category.image} image={category.image} alt={category.name} category />
        <CardContent sx={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:2, p:2.5}}>
             <Box sx={{minWidth:0}}>
                <Typography variant='h6' sx={{fontSize:{xs:18, md:21}, overflowWrap:'anywhere'}}>{category.name}</Typography>
                {category.productsCount != null && <Chip label={`${category.productsCount} ${t('products.products')}`} size='small' sx={{mt:1, bgcolor:'background.section', color:'text.secondary'}} />}
             </Box>
             <ArrowForwardIcon color='primary' sx={(theme)=>({flexShrink:0, transform:theme.direction == 'rtl' ? 'rotate(180deg)' : 'none'})} />
        </CardContent>
        </CardActionArea>
    </Card>
  )
}
