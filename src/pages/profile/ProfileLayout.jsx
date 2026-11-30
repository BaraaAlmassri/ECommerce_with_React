import { Box, List, ListItem, ListItemButton, ListItemText, Paper } from '@mui/material'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function ProfileLayout() {
  return (
    <Box sx={{display:'grid' ,gridTemplateColumns:{sx :'1fr' , md:'250px 1fr'} , gap:3 , py:3}}>

          <Paper>
            <List>
                <ListItemButton sx={{textAlign:'center'}} component={Link} to ='/profile'>
                    <ListItemText primary="My Profile"></ListItemText>
                </ListItemButton>
                <ListItemButton sx={{textAlign:'center'}} component={Link} to ='/profile/orders'>
                    <ListItemText primary="My Orders"></ListItemText>
                </ListItemButton>
            </List>
          </Paper>


          <Paper>
            <Outlet />
          </Paper>

    </Box>
  )
}
