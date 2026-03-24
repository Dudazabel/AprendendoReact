import StatusCard from './components/StatusCard'
import React, { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);

  return (
    <>
      <main>
      <StatusCard setor="Linha de Montagem" status="Ativo" cor="green" />
      <StatusCard setor="Manutenção" status="Pausado" cor="yellow" />
      <StatusCard setor="Expedição" status="Erro Crítico" cor="red" />
      <StatusCard setor="Ferramentaria" status="Ativo" cor="blue"/>
    </main>
    
    </>
  )
}

export default App
