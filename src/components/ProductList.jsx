import '../styles/ProductList.css'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'

// id="product-list" : hero banner 의 '상품 보러 가기' 버튼이 이 위치로 이동한다.
function ProductList() {
  return (
    <section id="product-list" className="product-list" aria-label="상품 목록">
      <div className="product-list__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductList
