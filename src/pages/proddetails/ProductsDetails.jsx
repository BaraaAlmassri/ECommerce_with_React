import { useState } from 'react'
import UseProductDetails from '../../hooks/UseProductDetails'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Alert, Box, Breadcrumbs, CircularProgress, Container, Link as MuiLink, Typography } from '@mui/material';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import ProductReviews from './ProductReviews';
import useAddToCart from '../../hooks/useAddToCart';
import { useAuthStore } from '../../store/useAuthStore';
import { Slide, toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import AddReviewDialog from '../../components/products/AddReviewDialog';
export default function ProductsDetails() {

const { t } = useTranslation();
    const [openReview, setOpenReview] = useState(false);
    const token = useAuthStore((state) => state.token)

    const navigate = useNavigate()

    const { id } = useParams();



    const { mutate: addToCart, isPending: addToCartPending } = useAddToCart();
    const { data, isPending, isError } = UseProductDetails(id)
    if (isPending) return <Box sx={{display:'flex', justifyContent:'center', py:8}}><CircularProgress aria-label={t('products.loadingProducts')} /></Box>
    if (isError) return <Container sx={{py:4}}><Alert severity='error'>{t('products.loadProductDetailsError')}</Alert></Container>



    const inStock = data.quantity > 0;


    const handleAddReview = () => {
        if (!token) {
            navigate('/login');
            return;
        }
        setOpenReview(true);
    }

    const handleAddToCart = () => {
        if (!token) {
            navigate("/login")
            return;
        }

        addToCart(data.id, {
            onSuccess: () => {
                toast.success(t('products.addToCartSuccess'), {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "colored",
                    transition: Slide,
                });
            },
            onError: (error) => {
                console.log(error);

            }
        })
    }


    return (
        <Container component='main' maxWidth={false} sx={{maxWidth:1280, px:{xs:2, sm:3, lg:4}, py:{xs:3, md:5}}}>
            <Breadcrumbs aria-label={t('products.breadcrumbs')} sx={{mb:3, '& .MuiBreadcrumbs-ol':{overflowWrap:'anywhere'}}}>
                <MuiLink component={Link} to='/' underline='hover' color='text.secondary'>{t('nav.home')}</MuiLink>
                <Typography color='text.primary' sx={{fontSize:14, overflowWrap:'anywhere'}}>{data.name}</Typography>
            </Breadcrumbs>
            <Box sx={{display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', md:'minmax(0,1.1fr) minmax(0,1fr)'}, alignItems:'start', gap:{xs:3, md:4}}}>
                <ProductGallery key={data.id} product={data} />
                <ProductInfo product={data} inStock={inStock} addToCartPending={addToCartPending} onAddToCart={handleAddToCart} />
            </Box>
            <ProductReviews product={data} onAddReview={handleAddReview} />
            {openReview && <AddReviewDialog key={id} productId={id} onClose={()=>setOpenReview(false)} />}
        </Container>
    )
}
