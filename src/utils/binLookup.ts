// utils/binLookup.ts
export interface BinLookupResponse {
  Status: string;
  Scheme: string;
  Type: string;
  Issuer: string;
  CardTier: string;
  Country: {
    A2: string;
    A3: string;
    N3: string;
    ISD: string;
    Name: string;
    Cont: string;
  };
}

// export class BINLookup {
//   static async getCardDetails(cardNumber: string): Promise<BinLookupResponse | null> {
//     const cleanNumber = cardNumber.replace(/\D/g, '');
    
//     // Only make API call if we have at least 6 digits (BIN)
//     if (cleanNumber.length < 6) {
//       return null;
//     }

//     const bin = cleanNumber.slice(0, 6);
    
//     try {
//       const response = await fetch(`https://data.handyapi.com/bin/${bin}`);
//       if (response.ok) {
//         const data: BinLookupResponse = await response.json();
//         return data;
//       }
//       return null;
//     } catch (error) {
//       console.error('BIN lookup error:', error);
//       return null;
//     }
//   }
// }

export class BINLookup {
  static async getCardDetails(cardNumber: string): Promise<BinLookupResponse | null> {
    const cleanNumber = cardNumber.replace(/\D/g, '');
    
    // Only make API call if we have at least 6 digits (BIN)
    if (cleanNumber.length < 6) {
      return null;
    }

    const bin = cleanNumber.slice(0, 6);

    try {
      const response = await fetch(`https://data.handyapi.com/bin/${bin}`, {
        headers: {
          'x-api-key':process.env.NEXT_PUBLIC_HANDY_API_KEY??'', // from your .env
        },
      });

      if (response.ok) {
        const data: BinLookupResponse = await response.json();
        return data;
      }

      console.error('BIN lookup failed with status:', response.status);
      return null;
    } catch (error) {
      console.error('BIN lookup error:', error);
      return null;
    }
  }
}



