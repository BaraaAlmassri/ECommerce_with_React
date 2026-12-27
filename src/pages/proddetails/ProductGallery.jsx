import { useState } from 'react'
import { Box, ButtonBase, Paper } from '@mui/material'
import ShopImage from '../../components/common/ShopImage'

export default function ProductGallery({product}) {
    const [selectedImage, setSelectedImage] = useState(product.image);
    const images = [product.image, ...product.subImages];

    return (
        <Box sx={{minWidth:0}}>
            <Paper elevation={0} sx={{border:1, borderColor:'divider', overflow:'hidden', bgcolor:'background.image', p:{xs:2, sm:3}, '& > .MuiBox-root':{aspectRatio:'4 / 3'}, '& img':{p:0, width:'auto', height:'auto', maxWidth:'100%', maxHeight:'100%', borderRadius:'12px'}}}>
                <ShopImage key={selectedImage} image={selectedImage} alt={product.name} />
            </Paper>
            {images.length > 1 && <Box sx={{display:'flex', flexWrap:'wrap', gap:1.5, mt:2}}>
                {images.map((image, index)=>
                    <ButtonBase key={image} onClick={()=>setSelectedImage(image)} aria-label={`${product.name} ${index + 1}`} aria-pressed={selectedImage === image} sx={{width:{xs:64, sm:80}, border:2, borderColor:selectedImage === image ? 'primary.main' : 'divider', borderRadius:0.75, overflow:'hidden', p:0.75, bgcolor:'background.image', '& img':{p:0, width:'auto', height:'auto', maxWidth:'100%', maxHeight:'100%', borderRadius:'8px'}}}>
                        <ShopImage image={image} alt={`${product.name} ${index + 1}`} />
                    </ButtonBase>
                )}
            </Box>}
        </Box>
    )
}
