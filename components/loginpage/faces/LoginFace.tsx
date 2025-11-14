import { InputField, SubmitButton } from '../ui/InputField';
import FormLink from '../ui/FormLink';

interface LoginFormProps {
  onSubmit: (e: React.FormEvent) => void;
  onForgotPassword: () => void;
  onSignup: () => void;
}

export default function LoginForm({ onSubmit, onForgotPassword, onSignup }: LoginFormProps) {
  return (
    <div className="content">
      <h2>Sign in</h2>
      <form onSubmit={onSubmit}>
        <InputField 
          type="text" 
          name="username" 
          placeholder="username" 
          label="username" 
        />
        <InputField 
          type="password" 
          name="password" 
          placeholder="password" 
          autoComplete="new-password"
          label="password" 
        />
        <SubmitButton value="Sign In" />
        <FormLink 
          text="Forgot Password?" 
          onClick={onForgotPassword}
          className="psw"
        />
        <FormLink 
          text="Not a user? Sign up" 
          onClick={onSignup}
          className="signup"
        />
      </form>
    </div>
  );
}