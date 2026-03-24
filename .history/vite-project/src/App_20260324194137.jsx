import './App.css'
import

function App() {

  return (
    <>
      <main>
      <StatusCard setor="Linha de Montagem" status="Ativo" cor="green" />
      <StatusCard setor="Manutenção" status="Pausado" cor="yellow" />
      <StatusCard setor="Expedição" status="Erro Crítico" cor="red" />
    </main>
    </>
  )
}

export default App
