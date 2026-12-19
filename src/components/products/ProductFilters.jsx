import { Alert, Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { UseCategories } from '../../hooks/UseCategories'

export default function ProductFilters({onApply}) {
    const {t} = useTranslation();
    const {data, isPending, isError} = UseCategories();
    const {register, control, handleSubmit, getValues, reset, formState:{errors}} = useForm({
        defaultValues:{search:'', categoryId:'', minPrice:'', maxPrice:'', minRate:'', maxRate:''},
        mode:'onBlur'
    });

    return (
        <Box component='form' onSubmit={handleSubmit(onApply)} sx={{mb:3}}>
            {isError && <Alert severity='error'>{t('home.loadCategoriesError')}</Alert>}
            <Box sx={{display:'grid', gap:2, gridTemplateColumns:{xs:'1fr', sm:'repeat(2,1fr)', md:'repeat(3,1fr)'}}}>
                <TextField label={t('products.search')} {...register('search')} />
                <FormControl disabled={isPending || isError}>
                    <InputLabel id='products-category-label'>{t('products.category')}</InputLabel>
                    <Controller name='categoryId' control={control} render={({field})=>
                        <Select {...field} labelId='products-category-label' label={t('products.category')}>
                            <MenuItem value=''>{t('products.allCategories')}</MenuItem>
                            {data?.map((category)=><MenuItem key={category.id} value={category.id}>{category.name}</MenuItem>)}
                        </Select>
                    } />
                </FormControl>
                <TextField label={t('products.minPrice')} type='number' slotProps={{htmlInput:{min:0, step:'any'}}}
                    {...register('minPrice', {min:{value:0, message:t('products.invalidPriceRange')}})}
                    error={!!errors.minPrice} helperText={errors.minPrice?.message} />
                <TextField label={t('products.maxPrice')} type='number' slotProps={{htmlInput:{min:0, step:'any'}}}
                    {...register('maxPrice', {
                        min:{value:0, message:t('products.invalidPriceRange')},
                        validate:(value)=>value === '' || getValues('minPrice') === '' || Number(value) >= Number(getValues('minPrice')) || t('products.invalidPriceRange')
                    })}
                    error={!!errors.maxPrice} helperText={errors.maxPrice?.message} />
                <TextField label={t('products.minRate')} type='number' slotProps={{htmlInput:{min:0, max:5, step:'any'}}}
                    {...register('minRate', {
                        min:{value:0, message:t('products.invalidRatingRange')},
                        max:{value:5, message:t('products.invalidRatingRange')}
                    })}
                    error={!!errors.minRate} helperText={errors.minRate?.message} />
                <TextField label={t('products.maxRate')} type='number' slotProps={{htmlInput:{min:0, max:5, step:'any'}}}
                    {...register('maxRate', {
                        min:{value:0, message:t('products.invalidRatingRange')},
                        max:{value:5, message:t('products.invalidRatingRange')},
                        validate:(value)=>value === '' || getValues('minRate') === '' || Number(value) >= Number(getValues('minRate')) || t('products.invalidRatingRange')
                    })}
                    error={!!errors.maxRate} helperText={errors.maxRate?.message} />
            </Box>
            <Button type='submit' variant='contained' sx={{mt:2}}>{t('products.applyFilters')}</Button>
            <Button sx={{mt:2, marginInlineStart:2}} onClick={()=>{
                reset();
                onApply({search:'', categoryId:'', minPrice:'', maxPrice:'', minRate:'', maxRate:''});
            }}>{t('products.resetFilters')}</Button>
        </Box>
    )
}
