import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchProducts,
  selectAllProducts,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const filteredProducts = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    if (normalized === '') {
      return products;
    }
    return products.filter((product) =>
      product.title.toLowerCase().includes(normalized),
    );
  }, [products, keyword]);

  return (
    <section>
      <div className="toolbar">
        <h1>Sản phẩm</h1>
        <input
          type="search"
          className="input toolbar__search"
          placeholder="Tìm sản phẩm theo tên..."
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </div>

      {(status === 'idle' || status === 'loading') && (
        <p className="message">Đang tải sản phẩm...</p>
      )}

      {status === 'failed' && (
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
      )}

      {status === 'succeeded' && filteredProducts.length === 0 && (
        <p className="message">Không tìm thấy sản phẩm phù hợp.</p>
      )}

      {status === 'succeeded' && filteredProducts.length > 0 && (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}