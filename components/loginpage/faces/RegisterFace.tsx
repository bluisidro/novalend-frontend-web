import { InputField, SubmitButton } from '../ui/InputField';
import FormLink from '../ui/FormLink';

interface SignupFormProps {
  onSubmit: (e: React.FormEvent) => void;
  onLogin: () => void;
}

export default function SignupForm({ onSubmit, onLogin }: SignupFormProps) {
  return (
    <div className="content">
      <h2>Sign up</h2>
      <form onSubmit={onSubmit}>
        <InputField 
          type="email" 
          name="email" 
          placeholder="email" 
          label="e-mail" 
        />
        <InputField 
          type="password" 
          name="password" 
          placeholder="password" 
          autoComplete="new-password"
          label="password" 
        />
        <InputField 
          type="password" 
          name="password2" 
          placeholder="password" 
          autoComplete="new-password"
          label="re-enter password" 
        />
        <SubmitButton value="Sign Up" />
        <FormLink 
          text="Already a user? Sign in" 
          onClick={onLogin}
          className="singin"
        />
      </form>
    </div>
  );
}