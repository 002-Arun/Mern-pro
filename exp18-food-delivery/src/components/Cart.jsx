
export default function Cart({ items, onChangeQty, onRemove, subtotal, deliveryFee, total }) {
  return (
    <aside className="cart">
      <h2>Your Order</h2>

      {items.length === 0 ? <p>Cart is empty.</p> :
        items.map(item => (
          <div className="cart-row" key={item.id}>
            <div>
              <b>{item.name}</b>
              <small>₹{item.price}</small>
            </div>

            <div className="quantity">
              <button onClick={() => onChangeQty(item.id, -1)}>−</button>
              {item.quantity}
              <button onClick={() => onChangeQty(item.id, 1)}>+</button>
            </div>

            <button onClick={() => onRemove(item.id)}>×</button>
          </div>
        ))
      }

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
      <p>Delivery: ₹{deliveryFee.toFixed(2)}</p>
      <h3>Total: ₹{total.toFixed(2)}</h3>
    </aside>
  );
}
