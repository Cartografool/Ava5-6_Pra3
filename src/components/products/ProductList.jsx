function ProductList({ produtos }){
    return(
        <div className="list-card">
            <h2>Produtos Cadastrados</h2>

            {produtos.length === 0 ?(
                <p>Nenhum produto cadastrado.</p>
            ): (
            <table>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Categoria</th>
                    </tr>
                </thead>
                
                <tbody>
                    {produtos.map((produto) => (
                        <tr key={produto.id}>
                            <td>{produto.nome}</td>
                            <td>{produto.preco}</td>
                            <td>{produto.categoria}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}    
        </div>
    );
}

export default ProductList;