import React from 'react';
import { X, MapPin, Clock, CheckCircle, Truck } from 'lucide-react';

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const orderStatus = {
    orderId: '#SK2024-0315',
    status: 'in_transit',
    estimatedTime: '12 minutes',
    driverName: 'Alex Rodriguez',
    driverPhone: '+1 (555) 123-4567',
    currentLocation: 'Main St & 5th Ave',
    deliveryAddress: '123 Athlete Way, Sports City, SC 12345'
  };

  const trackingSteps = [
    { id: 'confirmed', label: 'Order Confirmed', completed: true, time: '2:15 PM' },
    { id: 'preparing', label: 'Preparing Your Meals', completed: true, time: '2:18 PM' },
    { id: 'ready', label: 'Ready for Pickup', completed: true, time: '2:25 PM' },
    { id: 'in_transit', label: 'Out for Delivery', completed: true, time: '2:30 PM', active: true },
    { id: 'delivered', label: 'Delivered', completed: false, time: 'ETA 2:42 PM' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-6 border-b bg-blue-600 text-white">
            <div>
              <h2 className="text-xl font-bold">Track Your Order</h2>
              <p className="text-blue-100 text-sm">{orderStatus.orderId}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-blue-700 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* ETA Banner */}
            <div className="bg-green-50 border-b border-green-200 p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-green-800 font-semibold">Arriving in {orderStatus.estimatedTime}</p>
                  <p className="text-green-600 text-sm">Your driver is on the way!</p>
                </div>
              </div>
            </div>

            {/* Live Location Prompt */}
            <div className="bg-blue-50 border-b border-blue-200 p-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-blue-800 text-sm font-medium mb-1">Enable Live Location</p>
                  <p className="text-blue-600 text-xs leading-relaxed">
                    Enable live location to track your order in real-time and help our delivery partner reach you faster.
                  </p>
                </div>
                <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-blue-700 transition-colors">
                  Enable
                </button>
              </div>
            </div>

            {/* Mock Map */}
            <div className="p-4 border-b">
              <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                  <p className="text-gray-700 font-medium">Live Tracking</p>
                  <p className="text-gray-500 text-sm">Driver location: {orderStatus.currentLocation}</p>
                </div>
                {/* Mock route line */}
                <div className="absolute top-1/4 left-1/4 w-1/2 h-0.5 bg-blue-500 transform rotate-45"></div>
                <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Driver Info */}
            <div className="p-4 border-b">
              <h3 className="font-semibold text-gray-900 mb-3">Your Driver</h3>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">AR</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{orderStatus.driverName}</p>
                  <p className="text-gray-500 text-sm">{orderStatus.driverPhone}</p>
                </div>
                <button className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  Call Driver
                </button>
              </div>
            </div>

            {/* Order Progress */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Order Progress</h3>
              <div className="space-y-4">
                {trackingSteps.map((step, index) => (
                  <div key={step.id} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? step.active 
                          ? 'bg-blue-600 animate-pulse' 
                          : 'bg-green-500'
                        : 'bg-gray-200'
                    }`}>
                      {step.completed ? (
                        step.active ? (
                          <Clock className="w-4 h-4 text-white" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )
                      ) : (
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        step.completed ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-gray-500">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="p-4 bg-gray-50 border-t">
              <h4 className="font-medium text-gray-900 mb-2">Delivery Address</h4>
              <p className="text-gray-600 text-sm">{orderStatus.deliveryAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;