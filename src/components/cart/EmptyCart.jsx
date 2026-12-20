import { Box, Button, Paper, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function EmptyCart() {
    const {t} = useTranslation();

    return (
        <Paper elevation={0} sx={{border:1, borderColor:'divider', p:{xs:3, md:7}, textAlign:'center'}}>
            <Box sx={{width:88, height:88, borderRadius:'50%', bgcolor:'background.section', color:'primary.main', display:'flex', alignItems:'center', justifyContent:'center', mx:'auto', mb:3}}>
                <ShoppingBagOutlinedIcon sx={{fontSize:44}} />
            </Box>
            <Typography component='h2' variant='h5'>{t('cart.emptyTitle')}</Typography>
            <Typography color='text.secondary' sx={{mt:1.5, mb:3}}>{t('cart.emptyDescription')}</Typography>
            <Button component={Link} to='/' variant='contained' size='large'>{t('cart.continueShopping')}</Button>
        </Paper>
    )
}
