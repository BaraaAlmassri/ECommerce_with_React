import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import useUpdateProfile from '../../hooks/useUpdateProfile'

export default function EditProfileDialog({ profile, onClose }) {
    const { register, handleSubmit, formState: { isDirty } } = useForm({
        defaultValues: {
            fullName: profile.fullName,
            phoneNumber: profile.phoneNumber,
            city: profile.city ?? ''
        }
    , mode : 'onBlur' });
    const { mutate: updateProfile, isPending } = useUpdateProfile();

    const onSubmit = (values) => {
        updateProfile(values, {
            onSuccess: (data) => {
                if (data.success === false) {
                    toast.error(data.message);
                    return;
                }
                toast.success(data.message);
                onClose();
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || error.message || 'Failed to update profile');
            }
        });
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth='sm'>
            <DialogTitle>Edit Profile</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <TextField label='Full Name' fullWidth margin='normal' disabled={isPending} {...register('fullName')} />
                    <TextField label='Phone Number' fullWidth margin='normal' disabled={isPending} {...register('phoneNumber')} />
                    <TextField label='City' fullWidth margin='normal' disabled={isPending} {...register('city')} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={isPending}>Cancel</Button>
                    <Button type='submit' variant='contained' disabled={isPending || !isDirty}>
                        {isPending ? 'Saving...' : 'Save Changes'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
