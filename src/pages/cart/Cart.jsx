import useCart from '../../hooks/useCart'
import { useAuthStore } from '../../store/useAuthStore'
import { Alert, Box, Button, CircularProgress, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import CartItem from '../../components/cart/CartItem'
import CartSummary from '../../components/cart/CartSummary'
import CartHeader from '../../components/cart/CartHeader'
import EmptyCart from '../../components/cart/EmptyCart'

export default function Cart() {
    const token = useAuthStore((state)=> state.token);
    const {data, isPending, isError} = useCart();
    const {t} = useTranslation();

    if (!token) {
        return (
            <Container sx={{textAlign:'center', py:6}}>
                <Typography variant='h5'>{t('cart.loginRequired')}</Typography>
                <Button component={Link} to='/login' sx={{mt:2}}>{t('nav.login')}</Button>
            </Container>
        )
    }

    return (
        <Container component='main' maxWidth={false} sx={{maxWidth:1440, py:{xs:3, md:5}, px:{xs:2, sm:3, lg:4}, minHeight:'60vh'}}>
            <CartHeader itemCount={data?.items.length} />
            {isPending ? <Box sx={{display:'flex', justifyContent:'center', py:8}}><CircularProgress aria-label={t('cart.loading')} /></Box>
            : isError ? <Alert severity='error'>{t('cart.loadError')}</Alert>
            : data.items.length == 0 ? <EmptyCart />
            : <Box sx={{display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', lg:'minmax(0,2fr) minmax(0,1fr)'}, gap:{xs:3, lg:4}, alignItems:'start'}}>
                <Box sx={{display:'flex', flexDirection:'column', gap:2.5, minWidth:0}}>
                    {data.items.map((item)=>
                        <CartItem key={item.productId} item={item} />
                    )}
                </Box>
                <CartSummary total={data.cartTotal} subTotal={data.subTotal} totalDiscount={data.totalDiscount} itemCount={data.items.length} />
            </Box>}
        </Container>
    )
}
