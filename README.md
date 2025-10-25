# Twilio SMS Messaging Demo

A full-stack web application that demonstrates Twilio's Programmable Messaging API for sending SMS messages. Built with React, Vite, and Vercel Serverless Functions.

## 🚀 Features

- **SMS Form**: Clean, intuitive interface for entering phone numbers and messages
- **Real-time Feedback**: Success/error notifications with detailed status updates
- **Message History**: Track all sent messages with timestamps and delivery status
- **Professional UI**: Modern, responsive design with smooth animations
- **Error Handling**: Comprehensive error handling for various failure scenarios
- **Phone Validation**: Basic phone number format validation

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Vercel Serverless Functions (Node.js)
- **API**: Twilio Programmable Messaging API
- **Styling**: Pure CSS (no frameworks)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ and npm
- Twilio account with:
  - Account SID
  - Auth Token
  - Phone number with SMS capabilities

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd twilio-messaging-demo
npm install
```

### 2. Set up Twilio Credentials

Create a `.env.local` file in the root directory:

```env
VITE_TWILIO_ACCOUNT_SID=your_account_sid
VITE_TWILIO_AUTH_TOKEN=your_auth_token
VITE_TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

### 3. Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

### 4. Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_PHONE_NUMBER`

## 📱 Usage

1. **Enter Phone Number**: Include country code (e.g., +1 for US)
2. **Type Message**: Enter your SMS message (up to 160 characters)
3. **Send**: Click the "Send SMS" button
4. **Track**: View message history with delivery status

## 🔧 API Endpoints

### POST `/api/send-sms`

Sends an SMS message via Twilio.

**Request Body:**
```json
{
  "to": "+1234567890",
  "message": "Hello from Twilio!"
}
```

**Response:**
```json
{
  "success": true,
  "messageId": "SM1234567890abcdef",
  "status": "sent",
  "to": "+1234567890",
  "from": "+1987654321",
  "body": "Hello from Twilio!",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🎨 UI Components

- **Header**: Gradient background with app title and description
- **Form Section**: Clean form with phone number and message inputs
- **History Section**: Message log with status indicators
- **Notifications**: Toast notifications for success/error feedback
- **Responsive Design**: Mobile-friendly layout

## 🔒 Security Features

- CORS headers configured for API endpoints
- Input validation for phone numbers
- Error handling for Twilio API failures
- Environment variable protection

## 📊 Message Statuses

- **queued**: Message is queued for delivery
- **sent**: Message has been sent to carrier
- **delivered**: Message was delivered to recipient
- **failed**: Message delivery failed

## 🚨 Error Handling

The app handles various error scenarios:
- Invalid phone number format
- Missing Twilio credentials
- Network connectivity issues
- Twilio API rate limits
- Invalid phone numbers

## 🎯 Portfolio Highlights

This project demonstrates:
- **Full-stack development** with modern React and serverless architecture
- **API integration** with third-party services (Twilio)
- **Professional UI/UX** with clean, responsive design
- **Error handling** and user feedback systems
- **TypeScript** for type safety and better development experience
- **Serverless deployment** with Vercel

## 📝 License

MIT License - feel free to use this project for your portfolio or learning purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or issues, please open a GitHub issue or contact the maintainer.
