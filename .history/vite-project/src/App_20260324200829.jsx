import StatusCard from './components/StatusCard'
import React, { useState, useEffect} from 'react';

function App() {

  const [count, setCount] = useState(0);
  const [nome, setNome] = useState("");
  const [cliques, setCliques] = useState(0);

  useEffect(() => {
    document.title = `Cliques: ${cliques}`;
    
    console.log("O efeito rodou porque o estado mudou!");
  }, [cliques]);

  return (
    <>
      <main>
      <StatusCard setor="Linha de Montagem" status="Ativo" cor="green" />
      <StatusCard setor="Manutenção" status="Pausado" cor="yellow" />
      <StatusCard setor="Expedição" status="Erro Crítico" cor="red" />
      <StatusCard setor="Ferramentaria" status="Ativo" cor="blue"/>
    </main>
    <div>
      <p>Você clicou {count} vezes</p>
      {/* Usamos a função setCount para modificar o estado */}
      <button onClick={() => setCount(count + 1)}>
        Clique aqui
      </button>
    </div>
    <br></br>
    <input 
      type="text" 
      value={nome} 
      onChange={(e) => setNome(e.target.value)} 
      placeholder="Digite seu nome"/>
      <p>Nome do usuário {nome}</p>
      <br></br>
      <div style={{ padding: '20px' }}>
      <p>Você clicou {cliques} vezes no botão.</p>
      <button onClick={() => setCliques(cliques + 1)}>
        Adicionar Clique
      </button>
    </div>
    </>
  )
}

export default App
