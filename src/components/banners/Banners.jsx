import { Box, Card, CardActionArea, CardMedia } from '@mui/material'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { useLangStore } from '../../store/langStore'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function Banners({banners}) {
    const lang = useLangStore((state)=> state.language);

    if (banners.length == 0) return null;

    return (
        <Box sx={(theme)=>({
            borderRadius:1, overflow:'hidden', border:1, borderColor:'divider', bgcolor:'background.image',
            '& .swiper':{
                '--swiper-theme-color':theme.palette.primary.main,
                '--swiper-navigation-size':'16px'
            },
            '& .swiper-button-prev, & .swiper-button-next':{
                top:'auto', bottom:10, mt:0, width:32, height:32, borderRadius:'50%', bgcolor:'background.paper', border:1, borderColor:'divider'
            },
            '& .swiper-button-prev':{left:16},
            '& .swiper-button-next':{right:16},
            '& .swiper-horizontal > .swiper-pagination-bullets':{bottom:14, left:56, right:56, width:'auto'},
            '& .swiper-pagination-bullet':{bgcolor:'primary.main'}
        })}>
            <Swiper
                key={lang}
                dir={lang == 'ar' ? 'rtl' : 'ltr'}
                modules={[Autoplay, Navigation, Pagination]}
                slidesPerView={1}
                autoplay={banners.length > 1 ? {delay:5000, disableOnInteraction:false} : false}
                navigation={banners.length > 1}
                pagination={banners.length > 1 ? {clickable:true} : false}
                rewind
            >
                {banners.map((banner)=>
                    <SwiperSlide key={banner.id}>
                        <Card sx={{width:'100%', aspectRatio:'5 / 2', borderRadius:0, boxShadow:'none', bgcolor:'background.image'}}>
                            <CardActionArea
                                component={banner.linkType === 'Category' ? Link : 'div'}
                                to={banner.linkType === 'Category' ? `/products/category/${banner.linkValue}` : undefined}
                                sx={{width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center'}}
                            >
                                <CardMedia component={'img'} image={banner.image} alt={banner.title} sx={{display:'block', width:'100%', height:'100%', objectFit:'contain', objectPosition:'center'}} />
                            </CardActionArea>
                        </Card>
                    </SwiperSlide>
                )}
            </Swiper>
        </Box>
    )
}
