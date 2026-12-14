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
        <Box sx={{mb:4}}>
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
                        <Card>
                            <CardActionArea
                                component={banner.linkType === 'Category' ? Link : 'div'}
                                to={banner.linkType === 'Category' ? `/products/category/${banner.linkValue}` : undefined}
                            >
                                <CardMedia component={'img'} image={banner.image} alt={banner.title} sx={{width:'100%', height:'auto'}} />
                            </CardActionArea>
                        </Card>
                    </SwiperSlide>
                )}
            </Swiper>
        </Box>
    )
}
