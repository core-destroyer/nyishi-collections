const CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

export function razorpayKey() {
  return import.meta.env.VITE_RAZORPAY_KEY_ID || '';
}

export function apiBase() {
  return (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '');
}

export function isDemoCheckout() {
  return !razorpayKey();
}

function loadCheckoutScript() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${CHECKOUT_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = CHECKOUT_SRC;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function dismissedError() {
  const error = new Error('Checkout closed');
  error.code = 'dismissed';
  return error;
}

async function createServerOrder(amount, receipt) {
  const response = await fetch(`${apiBase()}/api/razorpay/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, currency: 'INR', receipt }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Razorpay could not open this order.');
  }
  return data;
}

async function verifyServerPayment(payload) {
  const response = await fetch(`${apiBase()}/api/razorpay/verify-payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'The payment could not be verified.');
  }
  return data;
}

/**
 * Places an order through Razorpay when a public key is configured.
 * With no key, returns a demonstration result and does not charge anyone.
 * Set VITE_RAZORPAY_KEY_ID to open Checkout. Set VITE_API_BASE as well
 * to create the order and verify the signature on the Express server.
 */
export async function placeOrder({ amount, customer, description }) {
  const orderId = `NC-${Math.floor(100000 + Math.random() * 900000)}`;
  const key = razorpayKey();

  if (!key) {
    return {
      mode: 'demo',
      orderId,
      paymentId: null,
      message: 'Demonstration only. Nothing was charged. Razorpay will take payment once the API keys are linked.',
    };
  }

  let razorpayOrderId;
  if (apiBase()) {
    const created = await createServerOrder(amount, orderId);
    razorpayOrderId = created.id;
  }

  const ready = await loadCheckoutScript();
  if (!ready || !window.Razorpay) {
    throw new Error('Razorpay Checkout could not be loaded. Check the connection and try again.');
  }

  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key,
      amount: Math.round(amount * 100),
      currency: 'INR',
      name: 'Nyishi Collections',
      description: description || `Order ${orderId}`,
      order_id: razorpayOrderId,
      prefill: {
        name: customer.name,
        email: customer.email,
        contact: customer.phone,
      },
      theme: { color: '#C6A15A' },
      handler: async (response) => {
        try {
          if (apiBase()) await verifyServerPayment(response);
          resolve({
            mode: 'razorpay',
            orderId,
            paymentId: response.razorpay_payment_id,
            message: 'Payment received. The atelier will confirm dispatch.',
          });
        } catch (error) {
          reject(error);
        }
      },
      modal: {
        ondismiss: () => reject(dismissedError()),
      },
    });

    checkout.on('payment.failed', (response) => {
      reject(new Error(response?.error?.description || 'The payment did not go through.'));
    });
    checkout.open();
  });
}
