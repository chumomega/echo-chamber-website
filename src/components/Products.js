import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { db, auth } from '../firebase';

import {
  Box,
  Container,
  Card,
  CardContent,
  Button,
  Typography,
  CircularProgress,
  Grid2,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Alert,
  Chip,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

const DEFAULT_BENEFITS = [
  'Reasoning for every analysis',
  'Diverse perspective recommendations',
  'Unlimited analyses across YouTube, Reddit, and Threads',
  'Priority support',
];

function PriceLine({ amount, currency, interval }) {
  return (
    <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 2 }}>
      <Typography
        variant="h3"
        sx={{ color: '#014397', fontWeight: 800, lineHeight: 1 }}
      >
        {amount}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
        {currency}
        {interval && ` / ${interval}`}
      </Typography>
    </Stack>
  );
}

function ProductCard({ product, onCheckout, disabled }) {
  const benefits = product.description
    ? product.description.split('\n').filter(Boolean)
    : DEFAULT_BENEFITS;

  const recurringPrices = product.prices.filter((p) => p.type === 'recurring');
  const oneTimePrices = product.prices.filter((p) => p.type !== 'recurring');
  const prices = recurringPrices.length > 0 ? recurringPrices : oneTimePrices;
  const featured = prices[0];

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        borderColor: 'divider',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent sx={{ p: 3.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#014397', fontWeight: 700 }}>
            {product.name}
          </Typography>
          {recurringPrices.length > 0 && (
            <Chip
              size="small"
              label="Subscription"
              sx={{ bgcolor: '#f2a1c4', color: '#014397', fontWeight: 600 }}
            />
          )}
        </Stack>

        {featured && (
          <PriceLine
            amount={featured.amount}
            currency={featured.currency}
            interval={featured.interval}
          />
        )}

        <Stack component="ul" spacing={1} sx={{ pl: 0, m: 0, mb: 3, listStyle: 'none' }}>
          {benefits.map((b, i) => (
            <Stack
              key={i}
              component="li"
              direction="row"
              spacing={1}
              alignItems="flex-start"
            >
              <CheckIcon fontSize="small" sx={{ color: '#014397', mt: '2px' }} />
              <Typography variant="body2" color="text.secondary">
                {b}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Box sx={{ mt: 'auto' }}>
          {prices.map((price) => (
            <Button
              key={price.id}
              fullWidth
              variant="contained"
              disabled={disabled}
              onClick={() => onCheckout(price.id)}
              sx={{
                bgcolor: '#014397',
                textTransform: 'none',
                fontWeight: 600,
                py: 1.25,
                mb: 1,
                '&:hover': { bgcolor: '#012d6b' },
                '&:last-of-type': { mb: 0 },
              }}
            >
              {prices.length > 1
                ? `${price.amount} ${price.currency} ${price.interval ? `/ ${price.interval}` : ''}`
                : 'Subscribe'}
            </Button>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [subscriptions, setSubscriptions] = useState(null);
  const [subLoading, setSubLoading] = useState(true);
  const [openLoadingDialog, setOpenLoadingDialog] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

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
    } finally {
      setSubLoading(false);
    }
  };

  const createCheckoutSession = async (priceId) => {
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    try {
      setOpenLoadingDialog(true);
      const checkoutSessionsRef = collection(
        db,
        'customers',
        loggedInUser.uid,
        'checkout_sessions'
      );
      const docRef = await addDoc(checkoutSessionsRef, {
        price: priceId,
        success_url: `${window.location.origin}/profile`,
        cancel_url: window.location.href,
      });

      onSnapshot(docRef, (snap) => {
        const data = snap.data();
        if (!data) return;
        if (data.error) {
          console.error(data.error);
          setOpenLoadingDialog(false);
          alert(`An error occurred: ${data.error.message}`);
        }
        if (data.url) {
          setRedirecting(true);
          window.location.assign(data.url);
        }
      });
    } catch (error) {
      console.error('Error creating checkout session:', error);
      setOpenLoadingDialog(false);
      alert('Failed to create checkout session.');
    }
  };

  const getProducts = async () => {
    try {
      const productsRef = collection(db, 'products');
      const q = query(productsRef, where('active', '==', true));
      const querySnapshot = await getDocs(q);
      const productsArray = [];

      for (const doc of querySnapshot.docs) {
        const productData = doc.data();
        const pricesRef = collection(doc.ref, 'prices');
        const priceSnap = await getDocs(pricesRef);
        const prices = priceSnap.docs
          .filter((p) => p.data().active !== false)
          .map((priceDoc) => {
            const priceData = priceDoc.data();
            const isRecurring = priceData.type === 'recurring';
            return {
              id: priceDoc.id,
              amount: (priceData.unit_amount / 100).toFixed(2),
              currency: priceData.currency.toUpperCase(),
              type: priceData.type,
              interval: isRecurring ? priceData.recurring?.interval : null,
            };
          });

        productsArray.push({ id: doc.id, ...productData, prices });
      }

      setProducts(productsArray);
    } catch (error) {
      console.error('Error fetching products and prices:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setLoggedInUser({ uid: user.uid });
      else setLoggedInUser(null);
    });
    getProducts();
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (loggedInUser) fetchSubscription(loggedInUser.uid);
  }, [loggedInUser]);

  const hasActive = (subscriptions || []).some((s) =>
    ['active', 'trialing', 'past_due'].includes(s.status)
  );

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{ py: 12 }}
      >
        <CircularProgress sx={{ color: '#014397' }} />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Box sx={{ textAlign: 'center', mb: 5 }}>
        <Typography
          variant="overline"
          sx={{ color: '#014397', letterSpacing: '0.12em', opacity: 0.8 }}
        >
          Pricing
        </Typography>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            color: '#014397',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            mt: 1,
            mb: 1.5,
          }}
        >
          Echo Chamber Premium
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 560, mx: 'auto', fontWeight: 400 }}
        >
          Unlimited analyses, deeper reasoning, and diverse perspectives on
          every link.
        </Typography>
      </Box>

      {loggedInUser && !subLoading && hasActive && (
        <Alert
          severity="info"
          sx={{ mb: 4, borderRadius: 2 }}
        >
          You already have an active subscription.{' '}
          <RouterLink to="/profile" style={{ color: '#014397', fontWeight: 600 }}>
            View it on your profile
          </RouterLink>
          .
        </Alert>
      )}

      {products.length > 0 ? (
        <Grid2 container spacing={3} justifyContent="center">
          {products.map((product) => (
            <Grid2 key={product.id} size={{ xs: 12, sm: 8, md: 5, lg: 4 }}>
              <ProductCard
                product={product}
                onCheckout={createCheckoutSession}
                disabled={hasActive}
              />
            </Grid2>
          ))}
        </Grid2>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="body1" color="text.secondary">
            No plans available right now. Please check back soon.
          </Typography>
        </Box>
      )}

      <Dialog open={openLoadingDialog} aria-labelledby="checkout-loading-title">
        <DialogTitle id="checkout-loading-title">
          {redirecting ? 'Redirecting to Stripe…' : 'Preparing checkout…'}
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, pb: 3 }}>
          <CircularProgress sx={{ color: '#014397' }} />
          <Typography variant="body2" color="text.secondary">
            {redirecting
              ? "You'll be redirected in a moment."
              : 'Hang tight — this usually takes a couple of seconds.'}
          </Typography>
        </DialogContent>
      </Dialog>
    </Container>
  );
}

export default Products;
