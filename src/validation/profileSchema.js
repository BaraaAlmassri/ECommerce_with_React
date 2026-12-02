import * as yup from 'yup'

export const changePasswordSchema = yup.object({
    CurrentPassword:yup.string().required('Current Password is required'),
    NewPassword:yup.string().required("Password is Required").min(6,"Password must have at least 6 chars")
        .matches(/[A-Z]/ , "Password must contains uppercase letter")
        .matches(/[a-z]/ , "Password must contains lowercase letter")
        .matches(/[0-9]/ , "Password must contains number")
        .matches(/[!@#$%^&*(),.?":{}|<>_\-+=]/, "Password must contain a special character"),
    ConfirmNewPassword:yup.string().required('Confirm New Password is required')
        .oneOf([yup.ref('NewPassword')], 'Passwords must match'),
})
