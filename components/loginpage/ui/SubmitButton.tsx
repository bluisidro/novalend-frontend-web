import { InputHTMLAttributes } from 'react';

interface SubmitButtonProps extends InputHTMLAttributes<HTMLInputElement> {
  value: string;
}

export default function SubmitButton({ value, ...props }: SubmitButtonProps) {
  return (
    <div className="field-wrapper">
      <input type="submit" value={value} {...props} />
    </div>
  );
}