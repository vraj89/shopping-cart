import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../store/CartContext';
import { formatCurrency } from '../../utils/discounts';
import Button from '../common/Button';

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useCart();
  
  const cartItem = cartItems.find(item => item.id === product.id);
  const isMaxQuantity = cartItem && cartItem.quantity >= 10;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="glass-panel animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', backgroundColor: 'var(--surface)' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        {isOutOfStock && (
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            backdropFilter: 'blur(2px)'
          }}>
            Out of Stock
          </div>
        )}
        {product.stock > 0 && product.stock <= 10 && (
          <span style={{
            position: 'absolute',
            top: '0.5rem',
            right: '0.5rem',
            background: 'var(--warning)',
            color: 'white',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            fontSize: '0.75rem',
            fontWeight: 'bold'
          }}>
            Low Stock
          </span>
        )}
      </div>
      
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{ 
            fontSize: '0.75rem', 
            color: 'var(--primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {product.category}
          </span>
        </div>
        
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: 600 }}>{product.name}</h3>
        
        <p style={{ 
          color: 'var(--text-muted)', 
          fontSize: '0.9rem', 
          marginBottom: '1rem', 
          flexGrow: 1,
          lineHeight: 1.5
        }}>
          {product.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <div>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--secondary)' }}>
              {formatCurrency(product.price)}
            </span>
            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Unavailable'}
            </span>
          </div>
          
          <Button 
            onClick={() => addToCart(product)}
            disabled={isOutOfStock || isMaxQuantity}
            title={isMaxQuantity ? "Maximum quantity (10) reached" : "Add to cart"}
            style={{ padding: '0.5rem 1rem' }}
          >
            <ShoppingCart size={18} />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
