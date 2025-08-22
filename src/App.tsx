import React, { useState } from 'react';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import HeroVideo from './components/HeroVideo';
import VideoSection from './components/VideoSection';
import TestimonialVideos from './components/TestimonialVideos';
import MealCategories from './components/MealCategories';
import MealListings from './components/MealListings';
import NutritionTracker from './components/NutritionTracker';
import OrderTracking from './components/OrderTracking';
import SubscriptionPlans from './components/SubscriptionPlans';
import Cart from './components/Cart';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';
import { MessageCircle } from 'lucide-react';

function App() {
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showOrderTracking, setShowOrderTracking] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header 
          onCartClick={() => setShowCart(true)} 
          onAuthClick={() => setShowAuth(true)} 
        />
        <AuthModal 
          isOpen={showAuth} 
          onClose={() => setShowAuth(false)} 
        />
        <HeroVideo />
        <MealCategories />
        <MealListings />
        <VideoSection />
        <NutritionTracker />
        <TestimonialVideos />
        <SubscriptionPlans />
        <Cart isOpen={showCart} onClose={() => setShowCart(false)} />
        <OrderTracking isOpen={showOrderTracking} onClose={() => setShowOrderTracking(false)} />
        <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />
        <Footer />
        
        {/* Floating Chat Button */}
        {!showChatBot && (
          <button
            onClick={() => setShowChatBot(true)}
            className="fixed bottom-4 right-4 w-14 h-14 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center z-40"
          >
            <MessageCircle className="w-6 h-6" />
          </button>
        )}
      </div>
    </CartProvider>
  );
}

export default App;