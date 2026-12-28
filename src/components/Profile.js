import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';
import { Link as RouterLink } from 'react-router-dom';
import {
  Typography,
  CircularProgress,
  Box,
  Container,
  Paper,
  Avatar,
  Stack,
  Button,
  Chip,
  Divider,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { createPortalLink } from '../firebase-functions/createPortalLink';

const ACTIVE_STATUSES = new Set(['active', 'trialing', 'past_due']);

function isActive(sub) {
  return ACTIVE_STATUSES.has(sub?.status);
}

function formatMoney(unitAmount, currency) {
  if (unitAmount == null) return '';
  const amount = (unitAmount / 100).toFixed(2);
  return `${amount} ${String(currency || '').toUpperCase()}`;
}

function formatDate(ts) {
  if (!ts) return '';
  const date = ts?.toDate ? ts.toDate() : new Date(ts);
  if (isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function titleCase(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase().replace(/_/g, ' ');
}

function ProfileHeader({ displayName, email }) {
  const initial = (displayName || email || '?').trim().charAt(0).toUpperCase();
  return (
    <Stack direction="row" alignItems="center" spacing={2.5} sx={{ mb: 4 }}>
      <Avatar
        sx={{
          width: 72,
          height: 72,
          bgcolor: '#f2a1c4',
          color: '#014397',
          fontWeight: 700,
          fontSize: 28,
        }}
      >
        {initial}
      </Avatar>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h5"
          sx={{ color: '#014397', fontWeight: 700, letterSpacing: '-0.01em' }}
          noWrap
        >
          {displayName || 'Welcome'}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {email}
        </Typography>
      </Box>
    </Stack>
  );
}

function ActiveSubscriptionCard({ subscription }) {
  const item = subscription.items?.[0];
  const price = item?.price;
  const amount = formatMoney(price?.unit_amount, price?.currency);
  const interval = price?.recurring?.interval;
  const nextBill = formatDate(subscription.current_period_end);
  const planName = price?.product?.name || 'Echo Chamber Premium';
  const cancelAtPeriodEnd = !!subscription.cancel_at_period_end;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
        <Typography
          variant="h6"
          sx={{ color: '#014397', fontWeight: 700, flex: 1 }}
        >
          {planName}
        </Typography>
        {cancelAtPeriodEnd ? (
          <Chip
            size="small"
            label="Cancels at period end"
            sx={{ bgcolor: '#fef3c7', color: '#92400e', fontWeight: 600 }}
          />
        ) : (
          <Chip
            size="small"
            label={titleCase(subscription.status)}
            sx={{ bgcolor: '#dcfce7', color: '#166534', fontWeight: 600 }}
          />
        )}
      </Stack>

      {amount && interval && (
        <Typography variant="body1" color="text.secondary" sx={{ mb: 0.5 }}>
          {amount} / {interval}
        </Typography>
      )}
      {nextBill && (
        <Typography variant="body2" color="text.secondary">
          {cancelAtPeriodEnd ? 'Ends' : 'Next bill'} on {nextBill}
        </Typography>
      )}

      <Divider sx={{ my: 2.5 }} />

      <Button
        variant="contained"
        onClick={() => createPortalLink()}
        sx={{
          bgcolor: '#014397',
          textTransform: 'none',
          fontWeight: 600,
          '&:hover': { bgcolor: '#012d6b' },
        }}
      >
        Manage subscription
      </Button>
    </Paper>
  );
}

function UpgradeCard({ wasSubscribed }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          mx: 'auto',
          mb: 2,
          borderRadius: '50%',
          bgcolor: '#f2a1c4',
          color: '#014397',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <LockOutlinedIcon />
      </Box>

      <Typography variant="h6" sx={{ color: '#014397', fontWeight: 700, mb: 1 }}>
        {wasSubscribed ? 'Your subscription has ended' : 'Upgrade to Premium'}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3, maxWidth: 360, mx: 'auto' }}
      >
        {wasSubscribed
          ? 'Resubscribe to get back the reasoning engine, diverse chamber recommendations, and unlimited analyses.'
          : 'Unlock the reasoning engine, diverse perspective recommendations, and unlimited analyses across YouTube, Reddit, and Threads.'}
      </Typography>
      <Button
        component={RouterLink}
        to="/premium"
        variant="contained"
        endIcon={<ArrowForwardIcon />}
        sx={{
          bgcolor: '#014397',
          textTransform: 'none',
          fontWeight: 600,
          '&:hover': { bgcolor: '#012d6b' },
        }}
      >
        {wasSubscribed ? 'Resubscribe' : 'See plans'}
      </Button>
    </Paper>
  );
}

function Profile() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [subscriptions, setSubscriptions] = useState(null);
  const [subLoading, setSubLoading] = useState(true);

  const fetchSubscription = async (uid) => {
    setSubLoading(true);
    try {
      const subscriptionRef = collection(db, `customers/${uid}/subscriptions`);
      const subscriptionDocs = await getDocs(subscriptionRef);
      const userSubscriptions = subscriptionDocs.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setSubscriptions(userSubscriptions);
    } catch (error) {
      console.error('Error fetching subscription: ', error);
      setSubscriptions([]);
    } finally {
      setSubLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setLoggedInUser({
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
        });
      } else {
        setLoggedInUser(null);
        setSubscriptions(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loggedInUser) fetchSubscription(loggedInUser.uid);
  }, [loggedInUser]);

  if (loggedInUser === null) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          You're not signed in.
        </Typography>
        <Button
          component={RouterLink}
          to="/login"
          variant="contained"
          sx={{
            bgcolor: '#014397',
            textTransform: 'none',
            fontWeight: 600,
            '&:hover': { bgcolor: '#012d6b' },
          }}
        >
          Sign in
        </Button>
      </Container>
    );
  }

  const activeSub = (subscriptions || []).find(isActive);
  const hasAnyHistory = (subscriptions || []).length > 0;

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 6 } }}>
      <ProfileHeader
        displayName={loggedInUser.displayName}
        email={loggedInUser.email}
      />

      <Typography
        variant="overline"
        sx={{
          color: 'text.secondary',
          letterSpacing: '0.08em',
          display: 'block',
          mb: 1.5,
        }}
      >
        Subscription
      </Typography>

      {subLoading ? (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <CircularProgress size={28} sx={{ color: '#014397' }} />
        </Paper>
      ) : activeSub ? (
        <ActiveSubscriptionCard subscription={activeSub} />
      ) : (
        <UpgradeCard wasSubscribed={hasAnyHistory} />
      )}
    </Container>
  );
}

export default Profile;
