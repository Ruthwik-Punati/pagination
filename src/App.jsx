import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    setProducts(data.products);
    console.log(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div className="products">
      {products.map((prod) => (
        <span>
          <img src={prod.thumbnail} alt={prod.title}></img>
          <span>{prod.title}</span>
        </span>
      ))}
    </div>
  );
}
