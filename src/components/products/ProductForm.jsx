import {useState} from "react";

function ProductForm({ onProductCreated }){
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [categoria, setCategoria] = useState("")


    async function handleSubmit(event){

        event.preventDefault(); // sem isso, o form tenta recarregar a pagina ao enviar
        
        if (!nome) {
            alert("Preencha todos os campos")
            return;
        }

        const response = await fetch("http://localhost:3000/api/produtos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome, preco, categoria
            })
        });

        if (!response.ok){
            alert("Erro ao cadastrar produto.");
        }

        setNome("");
        setPreco("");
        setCategoria("");


        onProductCreated();


    }

    return(
        <form className="form-card" onSubmit={handleSubmit}>
            <h2>Cadastrar Produto</h2>

            <label>Nome do produto</label>
            <input 
                type="text"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Ex: teclado gamer"
            />

            <label>Preço</label>
            <input 
                type="text"
                value={preco}
                onChange={(event) => setPreco(event.target.value)}
                placeholder="Ex: 500"
            />

            <label>Categoria</label>
            <input 
                type="text"
                value={categoria}
                onChange={(event) => setCategoria(event.target.value)}
                placeholder="Ex: Eletrônicos"
            />

            <button type="submit">Cadastrar</button>

        </form>
    );
}

export default ProductForm;