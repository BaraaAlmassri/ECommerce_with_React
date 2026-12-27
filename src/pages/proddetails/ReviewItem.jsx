import { Avatar, Box, Paper, Rating, Typography } from '@mui/material'

export default function ReviewItem({review}) {
  return (
    <Paper elevation={0} sx={{p:{xs:2, sm:3}, border:1, borderColor:'divider', minWidth:0}}>
        <Box sx={{display:'flex', alignItems:'center', gap:1.5, mb:2}}>
            <Avatar sx={{bgcolor:'background.section', color:'primary.main', fontWeight:700}}>{review.userName.charAt(0).toUpperCase()}</Avatar>
            <Box sx={{minWidth:0}}>
            <Typography sx={{fontWeight:600, overflowWrap:'anywhere'}}>
                {review.userName}
            </Typography>
            <Typography variant='caption' color='text.secondary'>
                { new Date(review.createdAt).toLocaleDateString()}
            </Typography>
            </Box>
          
        </Box>

        <Rating value={review.rating} readOnly size='small' sx={{color:'warning.main', mb:1}} />
        <Typography sx={{lineHeight:1.8, overflowWrap:'anywhere', whiteSpace:'pre-line'}}>{review.comment}</Typography>
    </Paper>
  )
}
