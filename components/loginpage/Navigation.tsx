'use client';

type FormType = 'login' | 'signup' | 'forgot-password';

interface NavigationProps {
  onFormChange: (form: FormType) => void;
}

export default function Navigation({ onFormChange }: NavigationProps) {
  return (
    <ul className="nav">
      <li onClick={() => onFormChange('login')}>SignIn</li>
      <li onClick={() => onFormChange('signup')}>Sign up</li>
      <li onClick={() => onFormChange('forgot-password')}>Forgot password</li>
    </ul>
  );
}