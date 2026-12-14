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
        <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth='sm'>
            <DialogTitle>{t('products.addReview')}</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Typography component='label' htmlFor='review-rating'>{t('products.rating')}</Typography>
                    <Controller
                        name='Rating'
                        control={control}
                        rules={{
                            required:t('products.ratingRequired'),
                            min:{value:1, message:t('products.ratingRequired')},
                            max:{value:5, message:t('products.ratingRequired')}
                        }}
                        render={({field})=>
                            <Rating {...field} id='review-rating' precision={1} max={5} disabled={isPending} onChange={(event, value)=>field.onChange(value)} />
                        }
                    />
                    {errors.Rating && <FormHelperText error>{errors.Rating.message}</FormHelperText>}
                    <TextField label={t('products.comment')} fullWidth margin='normal' multiline rows={3} disabled={isPending} {...register('Comment')} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={isPending}>{t('products.cancel')}</Button>
                    <Button type='submit' variant='contained' disabled={isPending}>
                        {isPending ? t('products.submittingReview') : t('products.addReview')}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
