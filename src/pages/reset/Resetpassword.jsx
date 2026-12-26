import { resetSchema } from '../../validation/authSchema';
import { Alert, Box, Button, Container, IconButton, InputAdornment, Link as MuiLink, Paper, TextField, Typography } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import LockResetIcon from '@mui/icons-material/LockReset'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import VerificationCodeInput from '../../components/auth/VerificationCodeInput'

export default function Resetpassword() {
    const [serverError, setServerError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const {t} = useTranslation();
    const {register, control, handleSubmit, formState:{errors, isSubmitting}} = useForm({
        resolver:yupResolver(resetSchema), mode:'onBlur'
    });

    const onSubmit = async (values)=>{
        try {
            await axios.patch('https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword', values);
            navigate('/login');
        } catch (err) {
            console.log(err.response);
            setServerError(t('auth.resetFailed'));
        }
    }

    return (
        <>
            <Navbar />
            <Container component='main' maxWidth={false} sx={{maxWidth:480, px:{xs:2, sm:3}, py:{xs:3, sm:5, md:7}}}>
                <Paper elevation={0} sx={{p:{xs:2.5, sm:4}, border:1, borderColor:'divider', borderTop:3, borderTopColor:'primary.main', boxShadow:'0 12px 48px rgba(0,0,0,0.06)'}}>
                    <Box sx={{width:64, height:64, borderRadius:'50%', bgcolor:'background.section', color:'primary.main', display:'flex', alignItems:'center', justifyContent:'center', mx:'auto', mb:2.5}}>
                        <LockResetIcon sx={{fontSize:32}} />
                    </Box>
                    <Typography component='h1' variant='h4' sx={{fontWeight:700, fontSize:{xs:26, sm:30}, textAlign:'center'}}>{t('auth.resetPassword')}</Typography>
                    <Typography variant='body2' color='text.secondary' sx={{mt:1.5, mb:2.5, lineHeight:1.8, textAlign:'center'}}>{t('auth.resetDescription')}</Typography>
                    <Box sx={{display:'flex', gap:1.5, p:1.5, mb:2, borderRadius:0.75, bgcolor:'background.section'}}>
                        <EmailOutlinedIcon color='primary' fontSize='small' sx={{mt:0.25}} />
                        <Box sx={{minWidth:0}}>
                            <Typography variant='body2' sx={{fontWeight:600}}>{t('auth.checkEmail')}</Typography>
                            <Typography variant='body2' color='text.secondary' sx={{mt:0.5, lineHeight:1.7}}>{t('auth.checkEmailDescription')}</Typography>
                        </Box>
                    </Box>
                    {serverError && <Alert severity='error' sx={{mb:2}}>{serverError}</Alert>}
                    <Box component='form' noValidate onSubmit={handleSubmit(onSubmit)} sx={(theme)=>({
                        '& .MuiOutlinedInput-root':{borderRadius:0.75, bgcolor:'background.default'},
                        '& .MuiOutlinedInput-notchedOutline':{textAlign:'start'},
                        '& .MuiFormHelperText-root':{mx:0, overflowWrap:'anywhere'},
                        '& .MuiInputLabel-root':{
                            maxWidth:'calc(100% - 32px)', left:'auto', right:'auto', insetInlineStart:0,
                            transformOrigin:theme.direction == 'rtl' ? 'top right' : 'top left',
                            transform:theme.direction == 'rtl' ? 'translate(-14px,16px) scale(1)' : 'translate(14px,16px) scale(1)',
                            '&.MuiInputLabel-shrink':{transform:theme.direction == 'rtl' ? 'translate(-14px,-9px) scale(0.75)' : 'translate(14px,-9px) scale(0.75)'}
                        }
                    })}>
                        <Controller
                            name='code' control={control} defaultValue=''
                            render={({field})=><VerificationCodeInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} inputRef={field.ref} error={errors.code} />}
                        />
                        <TextField
                            label={t('auth.newPassword')} type={showPassword ? 'text' : 'password'} autoComplete='new-password' fullWidth margin='normal'
                            {...register('newPassword')} error={!!errors.newPassword} helperText={errors.newPassword?.message}
                            slotProps={{input:{
                                startAdornment:<InputAdornment position='start' sx={{marginInlineEnd:1, marginInlineStart:0}}><LockOutlinedIcon fontSize='small' color='primary' /></InputAdornment>,
                                endAdornment:<InputAdornment position='end' sx={{marginInlineStart:1, marginInlineEnd:0}}>
                                    <IconButton type='button' aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')} aria-pressed={showPassword} onClick={()=>setShowPassword(!showPassword)} onMouseDown={(event)=>event.preventDefault()}>
                                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </IconButton>
                                </InputAdornment>
                            }}}
                        />
                        <TextField
                            label={t('auth.email')} type='email' autoComplete='email' fullWidth margin='normal'
                            {...register('email')} error={!!errors.email} helperText={errors.email?.message}
                            slotProps={{input:{startAdornment:<InputAdornment position='start' sx={{marginInlineEnd:1, marginInlineStart:0}}><EmailOutlinedIcon fontSize='small' color='primary' /></InputAdornment>}}}
                        />
                        <Button type='submit' variant='contained' fullWidth size='large' disabled={isSubmitting} sx={{mt:2, py:1.5, '&:hover':{boxShadow:2}}}>
                            {isSubmitting ? t('auth.resettingPassword') : t('auth.resetPassword')}
                        </Button>
                    </Box>
                    <Box sx={{mt:3, display:'flex', justifyContent:'center'}}>
                        <MuiLink component={Link} to='/login' variant='body2' underline='hover' sx={{display:'inline-flex', alignItems:'center', gap:1, fontWeight:600}}>
                            <ArrowBackIcon fontSize='small' sx={(theme)=>({transform:theme.direction == 'rtl' ? 'rotate(180deg)' : 'none'})} />
                            {t('auth.backToLogin')}
                        </MuiLink>
                    </Box>
                </Paper>
            </Container>
            <Footer />
        </>
    )
}
