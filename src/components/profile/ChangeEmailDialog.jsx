import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import useChangeEmail from '../../hooks/useChangeEmail'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../../store/useAuthStore'

export default function ChangeEmailDialog({ email, onClose }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const logout = useAuthStore((state)=> state.logout);
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            NewEmail: ''
        },
        mode: 'onBlur'
    });
    const { mutate: changeEmail, isPending } = useChangeEmail();

    const onSubmit = (values) => {
        changeEmail(values, {
            onSuccess: (data) => {
                if (data.success === false) {
                    toast.error(data.message);
                    return;
                }
                toast.success(data.message);
                onClose();
                logout(queryClient);
                navigate('/login');
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || error.message || 'Failed to change email');
            }
        });
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth='sm'>
            <DialogTitle>Change Email</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Typography>Current Email: {email}</Typography>
                    <TextField
                        label='New Email'
                        type='email'
                        required
                        fullWidth
                        margin='normal'
                        disabled={isPending}
                        {...register('NewEmail', { required: 'New email is required' })}
                        error={!!errors.NewEmail}
                        helperText={errors.NewEmail?.message}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={isPending}>Cancel</Button>
                    <Button type='submit' variant='contained' disabled={isPending}>
                        {isPending ? 'Sending...' : 'Change Email'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
