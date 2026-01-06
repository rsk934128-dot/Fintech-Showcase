import { type LucideIcon, CreditCard, Fingerprint, Award, ShieldCheck } from 'lucide-react';

export type ApiInfo = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  documentation: string;
};

export const apiData: ApiInfo[] = [
  {
    id: 'payments',
    name: 'Payments API',
    description: 'Enable secure and seamless payment processing for online and in-person transactions.',
    icon: CreditCard,
    documentation: `
## Mastercard Payments API Documentation

### Overview
The Mastercard Payments API allows you to integrate our global payment network into your application. It supports various payment methods including credit cards, debit cards, and digital wallets.

### Key Endpoints
- \`POST /v1/payments/charge\`: Creates a new payment transaction.
- \`GET /v1/payments/{id}\`: Retrieves details of a specific payment.
- \`POST /v1/payments/{id}/refund\`: Refunds a completed transaction.

### Request Body for /charge
\`\`\`json
{
  "amount": 99.99,
  "currency": "USD",
  "source": "tok_mastercard",
  "description": "Charge for test@example.com"
}
\`\`\`

### Security
All API requests must be authenticated with a Bearer token in the Authorization header. Requests are served over HTTPS.
    `,
  },
  {
    id: 'identity',
    name: 'Identity API',
    description: 'Verify user identities and streamline onboarding with our robust verification services.',
    icon: Fingerprint,
    documentation: `
## Mastercard Identity API Documentation

### Overview
The Mastercard Identity API provides tools for verifying user identity, helping to prevent fraud and comply with KYC regulations.

### Key Endpoints
- \`POST /v1/identity/verifications\`: Starts a new identity verification session.
- \`GET /v1/identity/verifications/{id}\`: Checks the status of a verification.

### Request Body for /verifications
\`\`\`json
{
  "type": "document",
  "document": {
    "type": "passport",
    "front": "base64-encoded-image"
  },
  "metadata": {
    "user_id": "usr_12345"
  }
}
\`\`\`
    `,
  },
  {
    id: 'rewards',
    name: 'Rewards API',
    description: 'Integrate loyalty and rewards programs to enhance customer engagement and retention.',
    icon: Award,
    documentation: `
## Mastercard Rewards API Documentation

### Overview
The Mastercard Rewards API allows you to create and manage loyalty programs, offering points, cashback, and other rewards to your customers.

### Key Endpoints
- \`POST /v1/rewards/enroll\`: Enrolls a user in a rewards program.
- \`POST /v1/rewards/points/credit\`: Adds points to a user's account.
- \`GET /v1/users/{userId}/rewards\`: Retrieves a user's rewards balance.

### Example: Crediting Points
\`\`\`json
{
  "userId": "usr_12345",
  "points": 100,
  "reason": "Completed purchase of $50"
}
\`\`\`
    `,
  },
  {
    id: 'fraud-detection',
    name: 'Fraud Detection API',
    description: 'Leverage AI to detect and prevent fraudulent transactions in real-time.',
    icon: ShieldCheck,
    documentation: `
## Mastercard Fraud Detection API

### Overview
Our AI-powered Fraud Detection API, 'Decision Intelligence', analyzes transactions in real-time to provide a risk score and recommendation.

### Key Endpoints
- \`POST /v1/fraud/assess\`: Assesses the risk of a given transaction.

### Request Body for /assess
\`\`\`json
{
  "transaction": {
    "amount": 125.50,
    "currency": "USD",
    "card_hash": "...",
    "merchant_id": "merch_abc"
  },
  "user": {
    "ip_address": "123.45.67.89",
    "account_age_days": 365
  }
}
\`\`\`

### Response
The API returns a risk score from 0 to 100 and a recommendation ('approve', 'review', 'decline').
    `,
  },
];
