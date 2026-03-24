export default function StatusCard({ setor, status, cor }) {
    return (
      <div style={{ borderLeft: `5px solid ${cor}`, padding: "10px", margin: "5px" }}>
        <h3>Setor: {setor}</h3>
        <p>Estado atual: <strong>{status}</strong></p>
      </div>
    );
  }