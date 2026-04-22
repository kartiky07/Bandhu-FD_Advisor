# Bandhu FD Advisor 🏦

**Bandhu** is a multilingual AI-powered FinTech platform designed to help users navigate the world of Fixed Deposits (FDs) in their own language. By leveraging the **Mistral AI** engine, Bandhu provides personalized recommendations, explains complex banking concepts through simple analogies, and facilitates a seamless FD booking experience.

![Bandhu Interface Placeholder](https://via.placeholder.com/800x400?text=Bandhu+FD+Advisor+Interface)

## 🌟 Key Features

- **🗣️ Multilingual Support**: Interact in **Hinglish, Hindi, Bhojpuri, or Telugu**. Perfect for users who prefer their native tongue.
- **🤖 AI-Driven Consultations**: Powered by `mistral-large-latest` to provide accurate, short, and crisp advice based on real-time bank rates.
- **📊 Real-Time Comparison**: Compare interest rates across major Indian banks (SBI, PNB, HDFC, ICICI, and more) for different tenures.
- **🚀 Seamless Booking Flow**: A simplified 3-step process to book FDs directly through the platform.
- **✨ Premium UI/UX**: Modern, responsive design featuring glassmorphism and smooth animations for a premium feel.

## 🛠️ Technology Stack

- **Frontend**: HTML5, Vanilla JavaScript, CSS3
- **Build Tool**: [Vite](https://vitejs.dev/)
- **AI Engine**: [Mistral AI API](https://mistral.ai/)
- **Deployment**: Firebase Hosting

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Mistral AI API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/kartiky07/Bandhu-FD_Advisor.git
   cd Bandhu-FD_Advisor
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory and add your Mistral API key:
   ```env
   VITE_MISTRAL_API_KEY=your_mistral_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

### 📦 Deployment

The project is configured for **Firebase Hosting**. To deploy:

1. Build the production assets:
   ```bash
   npm run build
   ```
2. Deploy to Firebase:
   ```bash
   firebase deploy
   ```

## 📂 Project Structure

```text
├── src/
│   ├── components/     # UI components (BookingFlow, Comparator, etc.)
│   ├── data/           # Static data like bank rates
│   ├── utils/          # Utility functions (AI integration, formatting)
├── main.js             # Main application logic
├── style.css           # Global styles and design system
├── index.html          # Main entry point
└── firebase.json       # Firebase configuration
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request or open an issue for any bugs or feature requests.

## 📄 License

This project is licensed under the MIT License.
