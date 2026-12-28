import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import ExtensionIcon from '@mui/icons-material/Extension';

const CHROME_EXT_URL =
  'https://chromewebstore.google.com/detail/echo-chamber/ihleleinncbgegegpiegibkbfbggncah?authuser=1&hl=en';
const APP_STORE_URL =
  'https://apps.apple.com/us/app/echochamber-break-the-bubble/id6753664425';

const AppleLogo = ({ size = 22 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const storeButtonBase = {
  textTransform: 'none',
  px: 2.5,
  py: 1.25,
  borderRadius: 2,
  minHeight: 56,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1.25,
  boxShadow: 'none',
  '&:hover': { boxShadow: 'none' },
};

const BadgeText = ({ top, bottom }) => (
  <Box sx={{ textAlign: 'left', lineHeight: 1 }}>
    <Typography component="span" sx={{ fontSize: 10, display: 'block', opacity: 0.75, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
      {top}
    </Typography>
    <Typography component="span" sx={{ fontSize: 17, fontWeight: 600, lineHeight: 1.1 }}>
      {bottom}
    </Typography>
  </Box>
);

const HeroSection = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '58vh',
        bgcolor: '#f2a1c4',
        px: { xs: 3, md: 6 },
        py: { xs: 6, md: 8 },
      }}
    >
      <Typography
        variant="overline"
        sx={{
          color: '#014397',
          opacity: 0.8,
          letterSpacing: '0.12em',
          mb: 1.5,
        }}
      >
        Media literacy, instantly
      </Typography>

      <Typography
        variant="h2"
        component="h1"
        sx={{
          color: '#014397',
          fontWeight: 700,
          letterSpacing: '-0.025em',
          lineHeight: 1.1,
          mb: 2,
          maxWidth: 820,
        }}
      >
        Break out of your echo chamber.
      </Typography>

      <Typography
        variant="h6"
        sx={{
          color: '#014397',
          opacity: 0.85,
          mb: 4,
          maxWidth: 640,
          fontWeight: 400,
        }}
      >
        See whether what you're reading leans biased — and find balanced
        perspectives — across YouTube, Reddit, and Threads.
      </Typography>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems="center"
        justifyContent="center"
      >
        <Button
          variant="contained"
          component="a"
          href={CHROME_EXT_URL}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            ...storeButtonBase,
            bgcolor: '#014397',
            color: '#fff',
            '&:hover': { ...storeButtonBase['&:hover'], bgcolor: '#012d6b' },
          }}
        >
          <ExtensionIcon sx={{ fontSize: 22 }} />
          <BadgeText top="Add to" bottom="Chrome" />
        </Button>

        <Button
          variant="contained"
          component="a"
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            ...storeButtonBase,
            bgcolor: '#000',
            color: '#fff',
            '&:hover': { ...storeButtonBase['&:hover'], bgcolor: '#1f1f1f' },
          }}
        >
          <AppleLogo />
          <BadgeText top="Download on the" bottom="App Store" />
        </Button>
      </Stack>
    </Box>
  );
};

export default HeroSection;
