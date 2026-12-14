import { Card, CardActionArea, CardContent, CardMedia, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

export default function CategoryItem({category}) {
  return (
    <Card>
        <CardActionArea component={Link} to={`/products/category/${category.id}`}>
        <CardMedia component={'img'} image={category.image} alt={category.name} sx={{height:180, objectFit:'contain'}} />
        <CardContent sx={{textAlign:'center'}}>
             <Typography  variant='h4'>{category.name}</Typography>
        </CardContent>
        </CardActionArea>
    </Card>
  )
}
