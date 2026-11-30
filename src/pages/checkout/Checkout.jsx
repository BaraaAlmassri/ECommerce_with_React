import React, { useState } from 'react'
import useCart from '../../hooks/useCart';
import { Alert, Box, Button, CircularProgress, FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup, Typography } from '@mui/material';
import CartSummary from '../../components/cart/CartSummary';
import CartItem from '../../components/cart/CartItem';
import useCheckout from '../../hooks/useCheckout';
import { toast } from 'react-toastify';

export default function Checkout() {
    const { data, isPending, isError } = useCart();

    const [paymentMethod, setPaymentMethod] = useState('Visa');

    const {mutate:checkout , isPending:isPendingPlaceOrder }= useCheckout();
    console.log(paymentMethod)


    const handlePlaceOrder = ()=>{
        checkout(paymentMethod , {
            onSuccess:(data)=>{
                     if(paymentMethod=="Visa"){
                        window.location.href = data.url;
                        return;
                     }

                     toast.success("order placed successfully")
            }
        })
    }

    if (isPending) {
        return <CircularProgress></CircularProgress>
    }

    if (isError) {
        return <Alert severity='error'>Failed to Load Cart Items</Alert>
    }

    return (
        <Box sx={{ py: 4 }}>
            <Typography>Checkout</Typography>

            <Box sx={{
                display: "grid", gridTemplateColumns: {
                    xs: '1fr', md: '2fr  1fr'

                }, gap: 4
            }}>

                <Box sx={{ mt: 3 }}>
                    {data.items.map((item) => (
                        <Box>
                            <Typography>
                                {item.productName} * {item.count}
                            </Typography>

                            <Typography sx={{ fontWeight: 'bold' }}>
                                ${item.totalPrice}
                            </Typography>
                        </Box>
                    ))}
                </Box>
                <Box sx={{ mt: 3 }}>
                    <Paper sx={{ p: 2, mr: 2 }}>
                       
                            <FormControl component="fieldset">
                                <FormLabel component="legend" >
                                    PaymentMethod
                                </FormLabel>
                                <RadioGroup
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                >
                                    <FormControlLabel value="Cash" control={<Radio />} label="Cash On Delivery" />
                                    <FormControlLabel value="Visa" control={<Radio />} label="Visa" />

                                </RadioGroup>
                            </FormControl>
                        
                        <Button variant='contained' fullWidth onClick={handlePlaceOrder}>
                            Place Order
                        </Button>
                    </Paper>
                </Box>
            </Box>
        </Box>
    )
}
