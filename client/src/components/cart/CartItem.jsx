import { Minus, Plus, Trash2, Package } from 'lucide-react';
import { useCart } from '../../store/CartContext';
import { formatCurrency } from '../../utils/discounts';
import Button from '../common/Button';
import Badge from '../common/Badge';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="glass-panel animate-fade-in" style={{ 
      display: 'flex', 
      alignItems: 'center', 
      padding: '1rem', 
      marginBottom: '1rem',
      gap: '1rem',
      flexWrap: 'wrap'
    }}>
      <img 
        src={item.image} 
        alt={item.name} 
        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} 
      />
      
      <div style={{ flexGrow: 1, minWidth: '200px' }}>
        <h4 style={{ margin: '0 0 0.25rem 0' }}>{item.name}</h4>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
          {formatCurrency(item.price)} each
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Package size={14} />
          <span>In stock: {item.stock}</span>
        </div>
        {item.quantity >= 5 && (
          <Badge type="warning" style={{ marginTop: '0.5rem' }}>High Quantity</Badge>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button 
          className="btn-icon" 
          onClick={() => updateQuantity(item.id, -1)}
          disabled={item.quantity <= 1}
          style={{ padding: '0.5rem' }}
        >
          <Minus size={16} />
        </button>
        
        <span style={{ width: '2.5rem', textAlign: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>
          {item.quantity}
        </span>
        
        <button 
          className="btn-icon" 
          onClick={() => updateQuantity(item.id, 1)}
          disabled={item.quantity >= 10}
          style={{ padding: '0.5rem' }}
        >
          <Plus size={16} />
        </button>
        
        {item.quantity >= 10 && (
          <span style={{ fontSize: '0.75rem', color: 'var(--warning)' }}>Max</span>
        )}
      </div>

      <div style={{ minWidth: '100px', textAlign: 'right', fontWeight: 'bold', fontSize: '1.1rem' }}>
        {formatCurrency(item.price * item.quantity)}
      </div>

      <Button 
        variant="danger" 
        icon 
        onClick={() => removeFromCart(item.id)}
        title="Remove item"
      >
        <Trash2 size={18} />
      </Button>
    </div>
  );
};

export default CartItem;
