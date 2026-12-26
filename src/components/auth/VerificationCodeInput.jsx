import { useRef, useState } from 'react'
import { Box, FormHelperText, FormLabel, TextField } from '@mui/material'
import { useTranslation } from 'react-i18next'

export default function VerificationCodeInput({value, onChange, onBlur, inputRef, error}) {
    const {t} = useTranslation();
    const inputs = useRef([]);
    const [digits, setDigits] = useState(()=>Array.from({length:4}, (_, index)=>value[index] || ''));

    if (value !== digits.join('')) {
        setDigits(Array.from({length:4}, (_, index)=>value[index] || ''));
    }

    return (
        <Box role='group' aria-labelledby='verification-code-label' sx={{mt:2, mb:1}}>
            <FormLabel id='verification-code-label' error={!!error} sx={{display:'block', mb:1.5, fontSize:14}}>{t('auth.verificationCode')}</FormLabel>
            <Box dir='ltr' sx={{display:'flex', justifyContent:'center', gap:{xs:1, sm:1.5}}}>
                {digits.map((digit, index)=>(
                    <TextField
                        key={index} value={digit} error={!!error}
                        inputRef={(element)=>{inputs.current[index] = element; if (index === 0) inputRef(element);}}
                        onChange={(event)=>{
                            const digit = event.target.value;
                            if (!/^\d?$/.test(digit)) return;
                            const nextDigits = [...digits];
                            nextDigits[index] = digit;
                            setDigits(nextDigits);
                            onChange(nextDigits.join(''));
                            if (digit && index < 3) inputs.current[index + 1].focus();
                        }}
                        onFocus={(event)=>event.target.select()}
                        onBlur={onBlur}
                        onKeyDown={(event)=>{
                            if (event.key === 'Backspace' && !digit && index > 0) {
                                event.preventDefault();
                                inputs.current[index - 1].focus();
                            }
                        }}
                        onPaste={(event)=>{
                            event.preventDefault();
                            const code = event.clipboardData.getData('text').trim();
                            if (!/^\d{4}$/.test(code)) return;
                            setDigits(code.split(''));
                            onChange(code);
                            inputs.current[3].focus();
                        }}
                        autoComplete={index === 0 ? 'one-time-code' : 'off'}
                        slotProps={{htmlInput:{
                            inputMode:'numeric', maxLength:1,
                            'aria-label':`${t('auth.verificationCode')} ${index + 1}`,
                            'aria-describedby':error ? 'verification-code-error' : undefined
                        }}}
                        sx={{width:{xs:44, sm:56}, '& .MuiOutlinedInput-input':{p:0, height:{xs:44, sm:56}, textAlign:'center', fontSize:24, fontWeight:700}}}
                    />
                ))}
            </Box>
            {error && <FormHelperText id='verification-code-error' error>{error.message}</FormHelperText>}
        </Box>
    )
}
