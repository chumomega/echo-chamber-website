import React from 'react';
import { Box, Container, Typography, Button, Paper } from '@mui/material';
import Grid2 from '@mui/material/Grid2';

const APP_STORE_URL =
  'https://apps.apple.com/us/app/echochamber-break-the-bubble/id6753664425';

const bullets = [
  {
    title: 'Analyze anywhere',
    description:
      'Share a YouTube video, Reddit thread, or X post straight to Echo Chamber from any app — no copy-paste.',
  },
  {
    title: 'Same engine, native app',
    description:
      'The same analysis you rely on in the Chrome extension, redesigned for the iPhone with a native share extension.',
  },
  {
    title: 'Private by design',
    description:
      'No tracking, no ads. Only the content you choose to analyze is sent to our servers.',
  },
];

const IOSSection = () => {
  return (
    <Box id="ios" sx={{ scrollMarginTop: 80, py: 6 }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: '#014397', letterSpacing: '0.1em' }}
          >
            Now on iPhone
          </Typography>
          <Typography
            variant="h3"
            component="h2"
            sx={{ color: '#014397', mt: 1, mb: 2 }}
          >
            Echo Chamber on iOS
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 640, mx: 'auto' }}
          >
            Spot biased echo chambers on YouTube, Reddit, and X — right from
            your phone.
          </Typography>
        </Box>

        <Grid2 container spacing={3} justifyContent="center" sx={{ mb: 4 }}>
          {bullets.map((b) => (
            <Grid2 key={b.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Paper
                elevation={1}
                sx={{ p: 3, height: '100%', borderRadius: 2 }}
              >
                <Typography
                  variant="h6"
                  sx={{ color: '#014397', mb: 1 }}
                  gutterBottom
                >
                  {b.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {b.description}
                </Typography>
              </Paper>
            </Grid2>
          ))}
        </Grid2>

        <Box sx={{ textAlign: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => window.open(APP_STORE_URL, '_blank')}
          >
            Download on the App Store
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default IOSSection;
