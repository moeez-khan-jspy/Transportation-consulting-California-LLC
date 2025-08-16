# Backend CORS Fix Guide

## The Issue
The frontend was getting blocked by CORS policy when trying to send data to your backend API. The correct endpoint is `https://nothern-star-logistic-inc-backend.vercel.app/api/email/send-with-attachments`.

## Backend Solution (Required)

Your backend needs to include CORS headers to allow requests from your frontend domain. Add this to your backend API:

### For Express.js (Node.js)
```javascript
// Install cors: npm install cors
const cors = require('cors');

// Allow all origins (for development)
app.use(cors());

// Or allow specific origins (for production)
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://127.0.0.1:5501', 'http://localhost:3000', 'https://yourdomain.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true
}));
```

### For Vercel (if using Vercel)
Create a `vercel.json` file:
```json
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Access-Control-Allow-Methods", "value": "GET, POST, PUT, DELETE, OPTIONS" },
        { "key": "Access-Control-Allow-Headers", "value": "Content-Type, Authorization, Accept" }
      ]
    }
  ]
}
```

### Manual Headers
Add these headers to your API response:
```javascript
res.header('Access-Control-Allow-Origin', '*');
res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
```

## Frontend Changes Made

I've already improved the frontend code to:

1. ✅ **Fixed favicon 404 error** - Updated path to use `logo.webp`
2. ✅ **Enhanced API request** - Added proper headers and error handling
3. ✅ **Better user feedback** - Shows status messages during the process
4. ✅ **Graceful error handling** - Users can still download PDF even if email fails
5. ✅ **Additional data sent** - Now sends more carrier information to backend

## Testing the API

You can test if your backend accepts requests using curl:

```bash
curl -X POST \
  -H "Content-Type: multipart/form-data" \
  -F "carrierName=Test Carrier" \
  -F "carrierEmail=test@example.com" \
  -F "pdf=@test.pdf" \
  https://nothern-star-logistic-inc-backend.vercel.app/api/email/send-with-attachments
```

## What Data is Now Sent to Backend

The frontend now sends these fields:
- `pdf` - The PDF file blob
- `carrierName` - Carrier company name
- `carrierEmail` - Email address for correspondence
- `carrierPhone` - Phone number
- `carrierUSDOT` - USDOT/MC number
- `agreementDate` - Agreement date
- `paymentMethod` - Selected payment method (Zelle, PayPal, etc.)

## Next Steps

1. **Fix CORS on your backend** using one of the methods above
2. **Test the API endpoint** to ensure it accepts multipart form data
3. **Verify email sending functionality** in your backend
4. **Deploy the changes** to your backend hosting service

The frontend is now ready and will work perfectly once the backend CORS issue is resolved! 