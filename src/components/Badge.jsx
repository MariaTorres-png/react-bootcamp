export default function Badge({ children }) {
  return (
    <span
      style={{
        fontSize: 12,
        background: '#eef',
        color: '#334',
        padding: '2px 8px',
        borderRadius: 999,
        marginLeft: 8,
        border: '1px solid #ccd'
      }}
    >
      {children}
    </span>
  )
}