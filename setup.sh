#!/bin/bash

echo "🚀 Twilio SMS Demo Setup"
echo "========================"
echo ""

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# Twilio Configuration
# Get these values from your Twilio Console: https://console.twilio.com/

TWILIO_ACCOUNT_SID=your_account_sid_here
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=your_twilio_phone_number_here

# Example:
# TWILIO_ACCOUNT_SID=your_account_sid_here
# TWILIO_AUTH_TOKEN=your_auth_token_here
# TWILIO_PHONE_NUMBER=+1234567890
EOF
    echo "✅ Created .env.local file"
else
    echo "⚠️  .env.local already exists"
fi

echo ""
echo "📋 Next steps:"
echo "1. Get your Twilio credentials from: https://console.twilio.com/"
echo "2. Update .env.local with your actual credentials"
echo "3. Run 'npm run dev' to start the development server"
echo "4. Run 'npm run deploy' to deploy to Vercel"
echo ""
echo "🎉 Setup complete!"
