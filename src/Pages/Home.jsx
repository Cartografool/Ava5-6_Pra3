import ProductList from "../components/products/ProductList";
import ProductForm from "../components/products/ProductForm";
import { useEffect, useState } from "react";

function Home() {
  const [produtos, setProdutos] = useState([]);

  async function carregarProdutos() {
    const response = await fetch("http://localhost:3000/api/produtos");
    const data = await response.json();
    setProdutos(data);
  }
  useEffect(() => {
    carregarProdutos();
  }, []);
  

  return (
      <section className="content">
        <ProductForm onProductCreated={carregarProdutos} />
        <ProductList produtos={produtos}/>
      </section>
  );
}

export default Home;