import React from "react";
import DetalhesProduto from "./components/DetalhesProduto";

function App() {
  const produtoA = {
    nome: "Notebook Gamer",
    preco: 5500,
    descricao: "Um notebook potente para jogos e edição."
  };

  return (
    <>
      <DetalhesProduto produto={produtoA} />
    </>
  );
}

export default App;
