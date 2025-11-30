export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }) {
  return (
    <button {...props} className={`px-4 py-2 rounded bg-accent text-white ${props.className ?? ""}`}>
      {props.children}
    </button>
  )
}