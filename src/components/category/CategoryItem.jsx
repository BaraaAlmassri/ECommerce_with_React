import { Card, CardActionArea, CardContent, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

export default function CategoryItem({category}) {
  return (
    <Card>
        <CardActionArea component={Link} to={`/products/category/${category.id}`}>
        <CardContent sx={{textAlign:'center'}}>
             <Typography  variant='h4'>{category.name}</Typography>
        </CardContent>
        </CardActionArea>
    </Card>
  )
}
