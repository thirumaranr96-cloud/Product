import ProductCard from "./ProductCard";

function ProductList({ products }) {
  return (
    <div>
      {products.map((products) => (
        <ProductCard product={products} />
      ))}
    </div>
  );
}

export default ProductList;