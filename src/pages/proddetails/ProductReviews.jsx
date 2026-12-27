import { Box, Button, Paper, Rating, Typography } from '@mui/material'
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined'
import { useTranslation } from 'react-i18next'
import ReviewItem from './ReviewItem'

export default function ProductReviews({product, onAddReview}) {
    const {t} = useTranslation();

    return (
        <Box component='section' sx={{mt:{xs:4, md:6}}}>
            <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:2, mb:2.5}}>
                <Typography component='h2' variant='h5'>{t('products.customerReviews')}</Typography>
                <Button variant='contained' onClick={onAddReview} sx={{gap:1}}><RateReviewOutlinedIcon fontSize='small' />{t('products.addReview')}</Button>
            </Box>
            <Paper elevation={0} sx={{p:{xs:2, sm:3}, mb:2.5, border:1, borderColor:'divider', bgcolor:'background.section', display:'flex', alignItems:'center', flexWrap:'wrap', gap:2}}>
                <Typography variant='h3' color='primary' sx={{fontWeight:700}}>{product.rate}</Typography>
                <Box>
                    <Rating value={product.rate} precision={0.5} readOnly sx={{color:'warning.main'}} />
                    <Typography variant='body2' color='text.secondary'>{product.reviews.length} {t('products.reviews')}</Typography>
                </Box>
            </Paper>
            {product.reviews.length === 0 ?
                <Paper elevation={0} sx={{p:4, textAlign:'center', border:1, borderColor:'divider'}}>
                    <RateReviewOutlinedIcon color='primary' sx={{fontSize:36, mb:1}} />
                    <Typography color='text.secondary'>{t('products.noReviews')}</Typography>
                </Paper>
                : <Box sx={{display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', md:'repeat(2,minmax(0,1fr))'}, gap:2}}>
                    {product.reviews.map((review, index)=><ReviewItem key={index} review={review} />)}
                </Box>
            }
        </Box>
    )
}
