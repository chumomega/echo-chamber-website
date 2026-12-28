import React, { useState, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Premium', to: '/premium' },
  { label: 'Support', to: '/support' },
];

export default function MenuAppBar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [showAuth, setShowAuth] = useState(true);
  const navigate = useNavigate();

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = (location) => {
    setAnchorEl(null);
    if (location) navigate(location);
  };

  const logoutFirebase = () => {
    signOut(auth)
      .then(() => {
        setAnchorEl(null);
        navigate('/');
      })
      .catch(() => {});
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setShowAuth(!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#014397' }}>
        <Toolbar sx={{ gap: 2, py: 1 }}>
          {/* Brand — logo + wordmark, both clickable */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              color: 'inherit',
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src="./echo-chamber-high-resolution-logo.png"
              alt="Echo Chamber"
              sx={{ height: 44, width: 44, objectFit: 'contain', borderRadius: 1 }}
            />
            <Typography
              variant="h6"
              component="span"
              sx={{ fontWeight: 700, letterSpacing: '-0.01em', color: '#fff' }}
            >
              Echo Chamber
            </Typography>
          </Box>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop nav — inline, hidden on mobile */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.to}
                component={RouterLink}
                to={item.to}
                sx={{
                  color: '#fff',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 1.75,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
                }}
              >
                {item.label}
              </Button>
            ))}
            {showAuth ? (
              <Button
                component={RouterLink}
                to="/login"
                sx={{
                  color: '#fff',
                  textTransform: 'none',
                  fontWeight: 500,
                  px: 1.75,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
                }}
              >
                Login
              </Button>
            ) : (
              <>
                <IconButton
                  size="large"
                  aria-label="account"
                  onClick={() => navigate('/profile')}
                  sx={{ color: '#fff' }}
                >
                  <AccountCircle />
                </IconButton>
                <Button
                  onClick={logoutFirebase}
                  sx={{
                    color: '#fff',
                    textTransform: 'none',
                    fontWeight: 500,
                    px: 1.75,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
                  }}
                >
                  Logout
                </Button>
              </>
            )}
          </Stack>

          {/* Mobile — hamburger only */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            {!showAuth && (
              <IconButton
                size="large"
                aria-label="account"
                onClick={() => navigate('/profile')}
                sx={{ color: '#fff', mr: 0.5 }}
              >
                <AccountCircle />
              </IconButton>
            )}
            <IconButton
              size="large"
              edge="end"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              sx={{ color: '#fff' }}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={() => handleClose(null)}
          >
            {NAV_ITEMS.map((item) => (
              <MenuItem key={item.to} onClick={() => handleClose(item.to)}>
                {item.label}
              </MenuItem>
            ))}
            {showAuth ? (
              <MenuItem onClick={() => handleClose('/login')}>Login</MenuItem>
            ) : (
              <MenuItem onClick={logoutFirebase}>Logout</MenuItem>
            )}
            <MenuItem onClick={() => handleClose('/privacy')}>Privacy</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
