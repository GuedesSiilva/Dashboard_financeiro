export function CardAtivo({ titulo, children }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "16px",
      borderRadius: "12px"
    }}>
      <h2>{titulo}</h2>
      {children}
    </div>
  )
}