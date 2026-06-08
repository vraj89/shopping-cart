import { useState } from 'react';
import { useCart } from '../../store/CartContext';
import { calculateCartTotals, formatCurrency } from '../../utils/discounts';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { CheckCircle, CreditCard, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { cartItems } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { 
    subtotal, 
    rule1Discount, 
    customDiscount, 
    rule2Discount, 
    totalDiscount, 
    finalAmount 
  } = calculateCartTotals(cartItems);

  const handleCheckout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsSuccess(true);
      setIsLoading(false);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <CheckCircle size={80} style={{ color: 'var(--secondary)', margin: '0 auto 1.5rem auto' }} />
        <h1 className="text-gradient">Order Successful!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.2rem' }}>
          Thank you for shopping with SmartCart. Your order is being processed.
        </p>
        <Link to="/">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in container" style={{ maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Secure Checkout</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', textAlign: 'center' }}>Complete your purchase safely</p>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>
            <Package size={20} />
            <h3 style={{ margin: 0 }}>Items in Order</h3>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '0.75rem 0', 
                borderBottom: '1px solid var(--glass-border)',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div>
                    <span>{item.name}</span>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                  </div>
                </div>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--secondary)' }}>
            <CreditCard size={20} />
            <h3 style={{ margin: 0 }}>Payment Summary</h3>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>

          {rule1Discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span>• Bulk Discount (10% on 3+ identical items)</span>
              <span>-{formatCurrency(rule1Discount)}</span>
            </div>
          )}

          {customDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span>• Promo: Buy 2 Get 1 Free</span>
              <span>-{formatCurrency(customDiscount)}</span>
            </div>
          )}

          {rule2Discount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span>• Cart Discount (5% on orders over ₹5000)</span>
              <span>-{formatCurrency(rule2Discount)}</span>
            </div>
          )}

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginTop: '1rem', 
            paddingTop: '1rem', 
            borderTop: '2px solid var(--glass-border)',
            fontSize: '1.4rem',
            fontWeight: 'bold'
          }}>
            <span>Total</span>
            <span className="text-gradient">{formatCurrency(finalAmount)}</span>
          </div>
          
          {totalDiscount > 0 && (
            <div style={{ textAlign: 'right', color: 'var(--secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
              You saved {formatCurrency(totalDiscount)} on this order! 🎉
            </div>
          )}
        </div>

        <Button 
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} 
          onClick={handleCheckout}
          disabled={cartItems.length === 0 || isLoading}
        >
          {isLoading ? <Loader /> : 'Confirm & Pay'}
        </Button>
      </div>
    </div>
  );
};

export default Checkout;
