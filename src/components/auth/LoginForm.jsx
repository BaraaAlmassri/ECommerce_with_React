import { useState } from 'react'
import { Alert, Box, Button, IconButton, InputAdornment, Link as MuiLink, TextField, Typography } from '@mui/material'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function LoginForm({register, handleSubmit, onSubmit, errors, isSubmitting, serverError}) {
    const {t} = useTranslation();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Box sx={{p:{xs:2.5, sm:4, md:5}, minWidth:0}}>
            <Typography variant='overline' color='primary' sx={{fontWeight:700, letterSpacing:1}}>{t('auth.loginLabel')}</Typography>
            <Typography component='h1' variant='h4' sx={{fontWeight:700, fontSize:{xs:27, sm:32}, mt:0.5}}>{t('auth.welcomeBack')}</Typography>
            <Typography variant='body2' color='text.secondary' sx={{mt:1.5, mb:2.5, lineHeight:1.8}}>{t('auth.loginDescription')}</Typography>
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
                <TextField
                    label={t('auth.email')} type='email' autoComplete='email' fullWidth margin='normal'
                    {...register('email')} error={!!errors.email} helperText={errors.email?.message}
                    slotProps={{input:{startAdornment:<InputAdornment position='start' sx={{marginInlineEnd:1, marginInlineStart:0}}><EmailOutlinedIcon fontSize='small' color='primary' /></InputAdornment>}}}
                />
                <TextField
                    label={t('auth.password')} type={showPassword ? 'text' : 'password'} autoComplete='current-password' fullWidth margin='normal'
                    {...register('password')} error={!!errors.password} helperText={errors.password?.message}
                    slotProps={{input:{
                        startAdornment:<InputAdornment position='start' sx={{marginInlineEnd:1, marginInlineStart:0}}><LockOutlinedIcon fontSize='small' color='primary' /></InputAdornment>,
                        endAdornment:<InputAdornment position='end' sx={{marginInlineStart:1, marginInlineEnd:0}}>
                            <IconButton type='button' aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')} aria-pressed={showPassword} onClick={()=>setShowPassword(!showPassword)} onMouseDown={(event)=>event.preventDefault()}>
                                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                            </IconButton>
                        </InputAdornment>
                    }}}
                />
                <Box sx={{mt:1, textAlign:'end'}}>
                    <MuiLink component={Link} to='/code' variant='body2' underline='hover' sx={{fontWeight:600}}>{t('footer.forgotPassword')}</MuiLink>
                </Box>
                <Button type='submit' variant='contained' fullWidth size='large' disabled={isSubmitting} sx={{mt:3, py:1.5, '&:hover':{boxShadow:2}}}>
                    {isSubmitting ? t('auth.signingIn') : t('auth.signIn')}
                </Button>
                <Typography variant='body2' color='text.secondary' sx={{mt:3, textAlign:'center', lineHeight:1.9}}>
                    {t('auth.noAccount')}{' '}
                    <MuiLink component={Link} to='/register' underline='hover' sx={{fontWeight:600}}>{t('auth.createAccount')}</MuiLink>
                </Typography>
            </Box>
        </Box>
    )
}
