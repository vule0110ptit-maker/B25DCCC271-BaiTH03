import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  clearCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from '../features/cart/cartSlice';
import { useAuth } from '../contexts/AuthContext';
import { formatPrice } from '../utils/formatPrice';

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);
  const { user } = useAuth();
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    dispatch(clearCart());
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="message message--success">
        <h1>Đặt hàng thành công!</h1>
        <p>Cảm ơn {user?.username}, đơn hàng của bạn đã được ghi nhận.</p>
        <Link to="/" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="message">
        <h1>Thanh toán</h1>
        <p>Giỏ hàng trống, không có gì để thanh toán.</p>
        <Link to="/" className="btn btn-primary">
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <section>
      <h1>Thanh toán</h1>
      <p>
        Người đặt hàng: <strong>{user?.username}</strong>
      </p>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{formatPrice(item.price)}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.price * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="cart-summary">
        <p>
          Tổng số lượng: <strong>{count}</strong>
        </p>
        <p>
          Tổng tiền: <strong>{formatPrice(total)}</strong>
        </p>
        <div className="cart-summary__actions">
          <Link to="/cart" className="btn btn-outline">
            Quay lại giỏ hàng
          </Link>
          <button type="button" className="btn btn-primary" onClick={handleOrder}>
            Đặt hàng
          </button>
        </div>
      </div>
    </section>
  );
}