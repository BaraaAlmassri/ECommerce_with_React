import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'react-toastify'
import { changePasswordSchema } from '../../validation/profileSchema'
import useChangePassword from '../../hooks/useChangePassword'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../../store/useAuthStore'

export default function ChangePasswordDialog({ onClose }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const logout = useAuthStore((state)=> state.logout);
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            CurrentPassword: '',
            NewPassword: '',
            ConfirmNewPassword: ''
        },
        resolver: yupResolver(changePasswordSchema),
        mode: 'onBlur'
    });
    const { mutate: changePassword, isPending } = useChangePassword();

    const onSubmit = (values) => {
        changePassword(values, {
            onSuccess: (data) => {
                if (data?.success === false) {
                    toast.error(data.message);
                    return;
                }
                toast.success(data?.message || 'Password changed successfully');
                onClose();
                logout(queryClient);
                navigate('/login');
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || error.message || 'Failed to change password');
            }
        });
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth='sm'>
            <DialogTitle>Change Password</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <TextField
                        label='Current Password'
                        type='password'
                        required
                        fullWidth
                        margin='normal'
                        disabled={isPending}
                        {...register('CurrentPassword')}
                        error={!!errors.CurrentPassword}
                        helperText={errors.CurrentPassword?.message}
                    />
                    <TextField
                        label='New Password'
                        type='password'
                        required
                        fullWidth
                        margin='normal'
                        disabled={isPending}
                        {...register('NewPassword')}
                        error={!!errors.NewPassword}
                        helperText={errors.NewPassword?.message}
                    />
                    <TextField
                        label='Confirm New Password'
                        type='password'
                        required
                        fullWidth
                        margin='normal'
                        disabled={isPending}
                        {...register('ConfirmNewPassword')}
                        error={!!errors.ConfirmNewPassword}
                        helperText={errors.ConfirmNewPassword?.message}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={isPending}>Cancel</Button>
                    <Button type='submit' variant='contained' disabled={isPending}>
                        {isPending ? 'Saving...' : 'Change Password'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
