import { Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import CategoryItem from './CategoryItem'

export default function HomeCategories({categories}) {
    const {t} = useTranslation();

    if (categories.length == 0) return null;

    return (
        <Box component='section' sx={{mt:{xs:3, md:5}, p:{xs:2, sm:3, md:4}, borderRadius:1}}>
            <Typography variant='h5' component={'h2'} sx={{mb:3, fontSize:{xs:21, md:28}}}>{t('home.categories')}</Typography>
            <Box sx={{display:'grid', gap:3, gridTemplateColumns:{
                xs:'minmax(0,1fr)',
                sm:'repeat(2,minmax(0,1fr))',
                md:'repeat(3,minmax(0,1fr))'
            }}}>
                {categories.map((category)=>
                    <CategoryItem key={category.id} category={category} />
                )}
            </Box>
        </Box>
    )
}
