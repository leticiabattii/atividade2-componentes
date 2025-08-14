import React from "react";

function DetalhesProduto({ produto }) {
  const { nome, preco, descricao } = produto;

  return (
    <div>
      <h2>{nome}</h2>
      <p>Preço: R$ {preco}</p>
      <p>{descricao}</p>
    </div>
  );
}

export default DetalhesProduto;
