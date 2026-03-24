import './App.css'

function App() {

  return (
    <>
      
    </>
  )
}

export default App

import StatusCard from '../components/StatusCard';

export default function PainelMonitoramento() {
  return (
    <main>
      <StatusCard setor="Linha de Montagem" status="Ativo" cor="green" />
      <StatusCard setor="Manutenção" status="Pausado" cor="yellow" />
      <StatusCard setor="Expedição" status="Erro Crítico" cor="red" />
    </main>
  );
}