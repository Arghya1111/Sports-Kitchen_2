import React, { useState } from 'react';

const PaymentChannel: React.FC = () => {
    const [amount, setAmount] = useState<number>(0);
    const [paymentMethod, setPaymentMethod] = useState<string>('credit-card');
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handlePayment = async () => {
        setIsProcessing(true);
        setError(null);
        try {
            // Simulate payment processing logic
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (amount > 0) {
                        resolve('Payment successful');
                    } else {
                        reject('Payment amount must be greater than zero');
                    }
                }, 2000);
            });
            alert('Payment successful');
        } catch (err) {
            setError(err as string);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="payment-channel">
            <h2>Payment Channel</h2>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="Enter amount"
            />
            <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
            >
                <option value="credit-card">Credit Card</option>
                <option value="paypal">PayPal</option>
                <option value="bank-transfer">Bank Transfer</option>
            </select>
            <button onClick={handlePayment} disabled={isProcessing}>
                {isProcessing ? 'Processing...' : 'Pay'}
            </button>
            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default PaymentChannel;