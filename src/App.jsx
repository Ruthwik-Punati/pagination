import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [page,setPage]=useState(1)
  const fetchProducts = async () => {
    const res = await fetch(`https://dummyjson.com/products?limit=10&skip=${(page*10 ) - 10 }`);
    const data = await res.json();
    setProducts(data.products);
    console.log(data);
  };

  const handlePageChange=(page)=>{
    setPage(page)
  }

  useEffect(() => {
    fetchProducts();
  }, [page]);
  return (
    <div><div className="products">
      {products.map((prod) => (
        <span className="products__single">
          <img src={prod.thumbnail} alt={prod.title}></img>
          <span>{prod.title}</span>
        </span>
      ))}
    </div>

   
      <div className="pagination">
    {  page>1 &&  <span onClick={()=>handlePageChange(page-1)}>⬅️</span>}
      {[...Array( page>10?page:10)].map((_,i)=>{
        return <span className={page === i+1 && "page__selected"} onClick={()=>handlePageChange(i+1)}>{i+1}</span>
      })}
      <span onClick={()=>handlePageChange(page+1)}>➡️</span>
      </div>
    </div>
  );
}
