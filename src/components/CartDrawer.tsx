import React from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--color-border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="#4754f6" />
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Your Cart</h4>
          </div>
          <button className="cart-icon-btn" style={{ background: '#f0f2f8', color: '#0b0d21' }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            <ShoppingBag size={48} strokeWidth={1} style={{ marginBottom: '16px', opacity: 0.4 }} />
            <p style={{ fontWeight: 600 }}>Your cart is empty.</p>
            <p style={{ fontSize: '0.88rem', marginTop: '4px' }}>Browse our pathology software packages to request a demo.</p>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--color-border-light)' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: '#4754f6', fontWeight: 700, fontSize: '0.9rem' }}>₹{item.price.toFixed(2)} / mo</div>
                </div>
                <button style={{ background: 'none', border: 'none', color: '#ff3b30', cursor: 'pointer' }} onClick={() => onRemoveItem(item.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ paddingTop: '20px', borderTop: '1px solid var(--color-border-light)', marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', marginBottom: '16px' }}>
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)} / mo</span>
          </div>

          <button className="btn-pill-blue" style={{ width: '100%', justifyContent: 'center' }} disabled={cartItems.length === 0}>
            <span>Proceed to Live Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
