interface ResponsiveFormFieldProps {
  children: React.ReactNode
  style?: React.CSSProperties
}

function ResponsiveFormField({ children, style }: ResponsiveFormFieldProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 10,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export default ResponsiveFormField