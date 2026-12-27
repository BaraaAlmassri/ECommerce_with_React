import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormHelperText, Rating, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import useAddReview from '../../hooks/useAddReview'

export default function AddReviewDialog({productId, onClose}) {
    const {t} = useTranslation();
    const {register, control, handleSubmit, reset, formState:{errors}} = useForm({
        defaultValues:{Rating:0, Comment:''},
        mode:'onBlur'
    });
    const {mutate:addReview, isPending} = useAddReview(productId);

    const onSubmit = (values)=>{
        addReview(values, {
            onSuccess:(data)=>{
                toast.success(data.message);
                reset();
                onClose();
            },
            onError:(error)=>{
                toast.error(error.response?.data?.message || error.message || t('products.addReviewError'));
            }
        });
    }

    return (
        <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth='sm' slotProps={{paper:{sx:{m:2, width:'calc(100% - 32px)', border:1, borderColor:'divider'}}}}>
            <DialogTitle sx={{fontWeight:700, px:{xs:2.5, sm:3}, pt:3}}>{t('products.addReview')}</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent sx={{px:{xs:2.5, sm:3}}}>
                    <Typography component='label' htmlFor='review-rating' sx={{display:'block', mb:1, fontWeight:600}}>{t('products.rating')}</Typography>
                    <Controller
                        name='Rating'
                        control={control}
                        rules={{
                            required:t('products.ratingRequired'),
                            min:{value:1, message:t('products.ratingRequired')},
                            max:{value:5, message:t('products.ratingRequired')}
                        }}
                        render={({field})=>
                            <Rating {...field} id='review-rating' precision={1} max={5} size='large' disabled={isPending} sx={{color:'warning.main'}} onChange={(event, value)=>field.onChange(value)} />
                        }
                    />
                    {errors.Rating && <FormHelperText error>{errors.Rating.message}</FormHelperText>}
                    <TextField label={t('products.comment')} fullWidth margin='normal' multiline rows={3} disabled={isPending} {...register('Comment')} sx={{mt:3, '& .MuiOutlinedInput-root':{borderRadius:0.75, bgcolor:'background.default'}}} />
                </DialogContent>
                <DialogActions sx={{px:{xs:2.5, sm:3}, pb:3, gap:1, flexWrap:'wrap'}}>
                    <Button onClick={onClose} disabled={isPending}>{t('products.cancel')}</Button>
                    <Button type='submit' variant='contained' disabled={isPending}>
                        {isPending ? t('products.submittingReview') : t('products.addReview')}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
