import { Container, Paper } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { registerSchema } from '../../validation/authSchema'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import AuthWelcomePanel from '../../components/auth/AuthWelcomePanel'
import RegisterForm from '../../components/auth/RegisterForm'

export default function Register() {
    const [serverError, setServerError] = useState(null);
    const navigate = useNavigate();
    const {t} = useTranslation();
    const {register, handleSubmit, formState:{errors, isSubmitting}} = useForm({
        resolver:yupResolver(registerSchema), mode:'onBlur'
    });

    const onSubmit = async (values)=>{
        try {
            await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Register', values);
            navigate('/login');
        } catch (err) {
            console.log(err.response);
            setServerError(t('auth.registrationFailed'));
        }
    }

    return (
        <>
            <Navbar />
            <Container component='main' maxWidth={false} sx={{maxWidth:1100, px:{xs:2, sm:3}, py:{xs:3, sm:5, md:7}}}>
                <Paper elevation={0} sx={{display:'grid', gridTemplateColumns:{xs:'minmax(0,1fr)', md:'minmax(0,2fr) minmax(0,3fr)'}, border:1, borderColor:'divider', overflow:'hidden', boxShadow:'0 12px 48px rgba(0,0,0,0.06)'}}>
                    <AuthWelcomePanel title={t('auth.welcomeTitle')} description={t('auth.welcomeDescription')} />
                    <RegisterForm register={register} handleSubmit={handleSubmit} onSubmit={onSubmit} errors={errors} isSubmitting={isSubmitting} serverError={serverError} />
                </Paper>
            </Container>
            <Footer />
        </>
    )
}
