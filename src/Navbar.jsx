import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';


const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: 'white', textDecoration: 'none' }} component={Link} to="/valorant">
          Valorant
        </Typography>
        <Button color="inherit" component={Link} to="/login">Login</Button>
        <Button color="inherit" component={Link} to="/register">Register</Button>
        <Button color="inherit" component={Link} to="/practice">Practice</Button>
        {/* <Button color="inherit" component={Link} to="/valorant">Valorant Info</Button> */}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
