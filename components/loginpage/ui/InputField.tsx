import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  type?: 'text' | 'password' | 'email';
}

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

interface SubmitButtonProps extends InputHTMLAttributes<HTMLInputElement> {
  value: string;
}

export function InputField({ label, type = 'text', ...props }: InputFieldProps) {
  return (
    <div className="field-wrapper">
      <input type={type} {...props} />
      <label>{label}</label>
    </div>
  );
}

export function TextareaField({ label, ...props }: TextareaFieldProps) {
  return (
    <div className="field-wrapper">
      <textarea {...props} />
      <label>{label}</label>
    </div>
  );
}

export function SubmitButton({ value, ...props }: SubmitButtonProps) {
  return (
    <div className="field-wrapper">
      <input type="submit" value={value} {...props} />
    </div>
  );
}