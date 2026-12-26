import { Container, Paper } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { loginSchema } from '../../validation/authSchema'
import { useAuthStore } from '../../store/useAuthStore'
import { useTranslation } from 'react-i18next'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import AuthWelcomePanel from '../../components/auth/AuthWelcomePanel'
import LoginForm from '../../components/auth/LoginForm'

export default function Login() {
    const login = useAuthStore((state)=> state.login);
    const [serverError, setServerError] = useState(null);
    const navigate = useNavigate();
    const {t} = useTranslation();
    const {register, handleSubmit, formState:{errors, isSubmitting}} = useForm({
        resolver:yupResolver(loginSchema), mode:'onBlur'
    });

    const onSubmit = async (values)=>{
        try {
            const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Login', values);
            login(response.data.accessToken);
            navigate('/');
        } catch (err) {
            console.log(err.response);
            setServerError(t('auth.loginFailed'));
        }
    }

    return (
        <>
            <Navbar />
            <Container component='main' maxWidth={false} sx={{maxWidth:1100, px:{xs:2, sm:3}, py:{xs:3, sm:5, md:7}}}>
                <Paper elevation={0} sx={{display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', md:'minmax(0,2fr) minmax(0,3fr)'}, border:1, borderColor:'divider', overflow:'hidden', boxShadow:'0 12px 48px rgba(0,0,0,0.06)'}}>
                    <AuthWelcomePanel title={t('auth.loginWelcomeTitle')} description={t('auth.loginWelcomeDescription')} compact />
                    <LoginForm register={register} handleSubmit={handleSubmit} onSubmit={onSubmit} errors={errors} isSubmitting={isSubmitting} serverError={serverError} />
                </Paper>
            </Container>
            <Footer />
        </>
    )
}
