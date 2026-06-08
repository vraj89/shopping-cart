import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../../store/CartContext';
import { calculateCartTotals, formatCurrency } from '../../utils/discounts';
import CartItem from '../../components/cart/CartItem';
import Button from '../../components/common/Button';

const Cart = () => {
  const { cartItems } = useCart();
  const { subtotal, totalDiscount, finalAmount } = calculateCartTotals(cartItems);

  if (cartItems.length === 0) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <ShoppingBag size={80} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
        <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/">
          <Button>
            <ShoppingCart size={18} />
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '0.5rem' }}>Your Cart</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{cartItems.length} item(s) in your cart</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        <div>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content', position: 'sticky', top: '100px' }}>
          <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
            Order Summary
          </h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          
          {totalDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
              <span>Discounts Applied</span>
              <span>-{formatCurrency(totalDiscount)}</span>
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
          
          <Link to="/checkout" style={{ display: 'block', textDecoration: 'none', marginTop: '1.5rem' }}>
            <Button style={{ width: '100%', justifyContent: 'space-between' }}>
              Proceed to Checkout
              <ArrowRight size={18} />
            </Button>
          </Link>
          
          <Link to="/" style={{ display: 'block', textDecoration: 'none', marginTop: '1rem' }}>
            <Button variant="danger" style={{ width: '100%' }}>
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
