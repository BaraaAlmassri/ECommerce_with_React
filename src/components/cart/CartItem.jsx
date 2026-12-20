import { Box, IconButton, Paper, Typography } from '@mui/material'
import useUpdateCartItem from '../../hooks/useUpdateCartItem'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import useRemoveItemFCart from '../../hooks/useRemoveItemFCart';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from 'react-i18next';
import ShopImage from '../common/ShopImage';

export default function CartItem({item}) {
  const {t} = useTranslation();

  const {mutate  : updateCartItem , isPending} = useUpdateCartItem();

  const {mutate : removeItemCart , isPending : isRemove} = useRemoveItemFCart(); 

  const handleRemove = ()=>{
    removeItemCart(item.productId, {
      onSuccess:()=>{
        toast.success(t('cart.itemRemoved'))
      }, 
      
      onError :()=>{
        toast.error(t('cart.removeError'))
      }
      
    });
     
    
  }

  const handleIncrease = ()=> {
    updateCartItem({productId : item.productId , count : item.count +1 });
  }
  const handleDecrease = ()=> {
    updateCartItem({productId : item.productId , count : item.count -1 });
  }
  return (
  <Paper elevation={0} sx={{p:{xs:2, sm:3}, border:1, borderColor:'divider', display:'grid', gridTemplateColumns:{xs:'80px minmax(0,1fr) 36px', sm:'112px minmax(0,1fr) 40px', lg:'128px minmax(0,1fr) 40px'}, columnGap:{xs:1.5, sm:2.5}, rowGap:2, alignItems:'start'}}>
    <Box sx={{gridRow:'1 / 3', borderRadius:'12px', overflow:'hidden', '& > .MuiBox-root':{p:{xs:1, sm:1.5}}, '& img':{p:0, width:'auto', height:'auto', maxWidth:'100%', maxHeight:'100%', borderRadius:'12px'}}}>
        <ShopImage key={item.productImage} image={item.productImage} alt={item.productName} />
    </Box>
    <Box sx={{minWidth:0}}>
        <Typography component='h2' sx={{fontWeight:600, fontSize:{xs:14, sm:17}, overflowWrap:'anywhere'}}>{item.productName}</Typography>
        <Typography variant='body2' color='text.secondary' sx={{mt:1}}>{t('cart.unitPrice')}</Typography>
        <Box sx={{display:'flex', flexWrap:'wrap', alignItems:'baseline', gap:1}}>
            <Typography color='primary' sx={{fontWeight:600, overflowWrap:'anywhere'}}>${item.finalPrice}</Typography>
            {item.discount > 0 && <Typography variant='body2' color='text.secondary' sx={{textDecoration:'line-through', overflowWrap:'anywhere'}}>${item.price}</Typography>}
        </Box>
    </Box>
    <IconButton onClick={handleRemove} disabled={isRemove} color='error' aria-label={t('cart.removeItem', {name:item.productName})} sx={{gridColumn:3, gridRow:1}}>
      <DeleteIcon fontSize='small' />
    </IconButton>
    <Box sx={{gridColumn:'2 / -1', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:2}}>
    <Box sx={{display:'flex', alignItems:'center', bgcolor:'background.section', border:1, borderColor:'divider', borderRadius:0.75}}>
        <IconButton onClick={handleDecrease} disabled={isPending || item.count == 1} color='primary' aria-label={t('cart.decreaseQuantity', {name:item.productName})} sx={{width:40, height:40}}>
               <RemoveIcon fontSize = "small"></RemoveIcon>
        </IconButton>
    

    <Typography aria-live='polite' sx={{minWidth:24, textAlign:'center', fontWeight:600}}>{item.count}</Typography>
 <IconButton onClick={handleIncrease} disabled={isPending} color='primary' aria-label={t('cart.increaseQuantity', {name:item.productName})} sx={{width:40, height:40}}>
               <AddIcon fontSize = "small" ></AddIcon>
        </IconButton>
</Box>

    <Box>
        <Typography variant='caption' color='text.secondary'>{t('cart.itemSubtotal')}</Typography>
        <Typography sx={{fontWeight:700, overflowWrap:'anywhere'}}>${item.totalPrice}</Typography>
    </Box>
    </Box>
  </Paper>
  )
}
