import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToCart } from '../features/cart/cartSlice';
import {
  fetchProducts,
  selectProductById,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';
import { formatPrice } from '../utils/formatPrice';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const dispatch = useAppDispatch();
  const product = useAppSelector((state) => selectProductById(state, productId));
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') {
    return <p className="message">Đang tải sản phẩm...</p>;
  }

  if (status === 'failed') {
    return (
      <div className="message message--error">
        <p>Không tải được sản phẩm: {error}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => dispatch(fetchProducts())}
        >
          Thử lại
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="message">
        <p>Không tìm thấy sản phẩm có mã {id}.</p>
        <Link to="/" className="btn btn-primary">
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <section className="detail">
      <Link to="/" className="detail__back">
        ← Quay lại danh sách
      </Link>
      <div className="detail__layout">
        <div className="detail__image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail__info">
          <span className="card__category">{product.category}</span>
          <h1>{product.title}</h1>
          <p className="detail__price">{formatPrice(product.price)}</p>
          <p className="detail__description">{product.description}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(addToCart(product))}
          >
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </section>
  );
}