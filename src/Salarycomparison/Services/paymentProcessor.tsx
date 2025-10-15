// services/paymentProcessor.ts

const PAYMENT_SERVER_URL = process.env.NEXT_PUBLIC_base_url_sec;

export interface TokenizationResponse {
  token: string;
  lastFour: string;
  cardType: string;
  expiry: string;
  success: boolean;
}

export interface PaymentResponse {
  success: boolean;
  paymentId: string;
  message?: string;
}

export const createPaymentToken = async (cardData: {
  cardNumber: string;
  expiry: string;
  cvc: string;
  cardName: string;
}): Promise<TokenizationResponse> => {
  try {
    console.log('Creating payment token with secure server...');
    
    const response = await fetch(`${PAYMENT_SERVER_URL}/payment/tokenize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        card_number: cardData.cardNumber,
        expiry_date: cardData.expiry.replace('/', '-'),
        cvv: cardData.cvc,
        name_on_card: cardData.cardName
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Tokenization failed');
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Tokenization failed');
    }

    return data;
  } catch (error) {
    console.error('Tokenization error:', error);
    throw new Error(error instanceof Error ? error.message : 'Tokenization failed');
  }
};

export const processPaymentWithToken = async (paymentData: {
  token: string;
  amount: number;
  sal_id: string;
  save_payment_details: boolean;
  currency?: string;
}): Promise<PaymentResponse> => {
  try {
    console.log('Processing payment with token...');
    
    const response = await fetch(`${PAYMENT_SERVER_URL}/payment/process`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        payment_token: paymentData.token,
        amount: paymentData.amount,
        sal_id: paymentData.sal_id,
        save_payment_details: paymentData.save_payment_details,
        currency: paymentData.currency || 'USD'
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Payment processing failed');
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Payment processing failed');
    }

    return data;
  } catch (error) {
    console.error('Payment processing error:', error);
    throw new Error(error instanceof Error ? error.message : 'Payment processing failed');
  }
};

// Luhn algorithm validation for card number
export const luhnCheck = (cardNumber: string): boolean => {
  if (!cardNumber || cardNumber.length < 13) return false;
  
  let sum = 0;
  let isEven = false;

  // Clean the card number (remove spaces)
  const cleanNumber = cardNumber.replace(/\D/g, '');

  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber.charAt(i));

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

// Validate card type based on number
export const getCardType = (cardNumber: string): string => {
  const cleanNumber = cardNumber.replace(/\D/g, '');
  
  // Visa
  if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(cleanNumber)) {
    return 'visa';
  }
  // Mastercard
  if (/^5[1-5][0-9]{14}$/.test(cleanNumber)) {
    return 'mastercard';
  }
  // American Express
  if (/^3[47][0-9]{13}$/.test(cleanNumber)) {
    return 'amex';
  }
  // Discover
  if (/^6(?:011|5[0-9]{2})[0-9]{12}$/.test(cleanNumber)) {
    return 'discover';
  }
  
  return 'unknown';
};