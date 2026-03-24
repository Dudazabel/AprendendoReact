import StatusCard from './components/StatusCard'

function App() {

  return (
    <>
      <main>
      <StatusCard setor="Linha de Montagem" status="Ativo" cor="green" />
      <StatusCard setor="Manutenção" status="Pausado" cor="yellow" />
      <StatusCard setor="Expedição" status="Erro Crítico" cor="red" />
      <StatusCard setor="Ferramenta"
    </main>
    </>
  )
}

export default App
