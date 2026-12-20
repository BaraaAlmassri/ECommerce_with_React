import { Box, Button, Divider, Paper, Typography } from '@mui/material'
import useClearCart from '../../hooks/useClearCart'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'



export default function CartSummary({total, subTotal, totalDiscount, itemCount}) {
  const {t} = useTranslation();

  const {mutate : clearitem , isPending }= useClearCart();

  const handleClearCart =()=>{
    clearitem() ;
     
    }
  

  return (
    <Paper elevation={0} sx={{border:1, borderColor:'divider', p:{xs:2.5, sm:3}, position:{lg:'sticky'}, top:24}}>
        <Typography component='h2' variant='h6' sx={{mb:2.5}}>
            {t('cart.orderSummary')}
        </Typography>

        <Divider />
        <Box sx={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:2, py:2.5}}>
            <Typography color='text.secondary'>{t('cart.items')}</Typography>
            <Typography sx={{fontWeight:600}}>{itemCount}</Typography>
        </Box>
        <Box sx={{display:'flex', justifyContent:'space-between', gap:2, mb:2}}>
            <Typography color='text.secondary'>{t('cart.subTotal')}</Typography>
            <Typography sx={{fontWeight:600, overflowWrap:'anywhere'}}>${subTotal}</Typography>
        </Box>
        <Box sx={{display:'flex', justifyContent:'space-between', gap:2, mb:2.5}}>
            <Typography color='text.secondary'>{t('cart.discount')}</Typography>
            <Typography color='primary' sx={{fontWeight:600, overflowWrap:'anywhere'}}>${totalDiscount}</Typography>
        </Box>
        <Divider />
        <Box sx={{display:'flex', alignItems:'baseline', flexWrap:'wrap', justifyContent:'space-between', gap:1.5, py:3}}>
            <Typography sx={{fontWeight:600}}>{t('cart.total')}</Typography>
            <Typography variant='h5' color='primary' sx={{overflowWrap:'anywhere'}}>${total}</Typography>
        </Box>
        <Button fullWidth variant='contained' size='large' component={Link} to='/Checkout'>{t('cart.checkout')}</Button>

           <Button
        fullWidth
        variant="outlined"
        color="error"
        onClick={handleClearCart}
        disabled={isPending}

        sx={{mt:2}}
      >
        {isPending ? t('cart.clearing') : t('cart.clearCart')}
      </Button>
       
    </Paper>
  )
}
