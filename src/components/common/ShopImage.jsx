import { useState } from 'react'
import { Box } from '@mui/material'
import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined'
import { useTranslation } from 'react-i18next'

export default function ShopImage({image, alt, category = false}) {
    const [failed, setFailed] = useState(false);
    const {t} = useTranslation();

    return (
        <Box sx={{aspectRatio:category ? '16 / 10' : '1 / 1', width:'100%', bgcolor:'background.image', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center'}}>
            {image && !failed ?
                <Box component='img' src={image} alt={alt} loading='lazy' onError={()=>setFailed(true)} sx={{width:'100%', height:'100%', objectFit:category ? 'cover' : 'contain', p:category ? 0 : {xs:2, sm:3}, transition:'transform 200ms ease'}} />
                : <Box role='img' aria-label={`${alt}: ${t('products.imageUnavailable')}`} sx={{display:'flex', color:'text.secondary'}}><ImageNotSupportedOutlinedIcon sx={{fontSize:40}} /></Box>
            }
        </Box>
    )
}
