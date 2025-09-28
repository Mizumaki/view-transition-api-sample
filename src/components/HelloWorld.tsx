export const HelloWorld = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div>
      <p>hello world</p>
      {children}
    </div>
  )
}
