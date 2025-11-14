interface FormLinkProps {
  text: string;
  onClick: () => void;
  className?: string;
}

export default function FormLink({ text, onClick, className = '' }: FormLinkProps) {
  return (
    <span 
      className={className}
      onClick={onClick}
      style={{ 
        marginTop: '10px', 
        marginBottom: '25px', 
        display: 'block', 
        fontSize: '12px', 
        textAlign: 'center', 
        color: 'var(--navy-blue)' 
      }}
    >
      {text}
    </span>
  );
}