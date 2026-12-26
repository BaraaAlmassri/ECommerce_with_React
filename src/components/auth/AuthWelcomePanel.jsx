import { Box, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import { useTranslation } from 'react-i18next'

export default function AuthWelcomePanel({title, description, compact = false}) {
    const {t} = useTranslation();

    return (
        <Box sx={{display:{xs:'none', md:'flex'}, flexDirection:'column', justifyContent:'space-between', bgcolor:'primary.main', color:'primary.contrastText', p:{md:4, lg:5}, gap:compact ? 3 : 5, minWidth:0}}>
            <Typography variant='h5' sx={{display:'flex', alignItems:'center', gap:1, fontWeight:700}}>
                <ShoppingBagOutlinedIcon />KaShop
            </Typography>
            <Box>
                <Box sx={{width:compact ? 64 : 88, height:compact ? 64 : 88, display:'flex', alignItems:'center', justifyContent:'center', border:1, borderColor:'currentColor', borderRadius:1, mb:compact ? 2 : 3}}>
                    <StorefrontOutlinedIcon sx={{fontSize:compact ? 40 : 48}} />
                </Box>
                <Typography variant={compact ? 'h5' : 'h4'} component='h2' sx={{fontWeight:700, lineHeight:1.3, mb:2, overflowWrap:'anywhere'}}>{title}</Typography>
                <Typography sx={{lineHeight:1.9, opacity:0.9}}>{description}</Typography>
            </Box>
            <Box sx={{display:'flex', flexDirection:'column', gap:compact ? 1.5 : 2.5, '& > div':{display:'flex', alignItems:'center', gap:1.5}, '& p':{fontSize:14}}}>
                <Box><ShoppingBagOutlinedIcon fontSize='small' /><Typography>{t('auth.browseBenefit')}</Typography></Box>
                <Box><LocalOfferOutlinedIcon fontSize='small' /><Typography>{t('auth.dealsBenefit')}</Typography></Box>
                <Box><ReceiptLongOutlinedIcon fontSize='small' /><Typography>{t('auth.ordersBenefit')}</Typography></Box>
            </Box>
        </Box>
    )
}
