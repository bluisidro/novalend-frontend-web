'use client';

import { useState } from 'react';
import LoginFace from './faces/LoginFace';
import RegisterFace from './faces/RegisterFace';

type FormType = 'login' | 'signup';

export default function LoginForm() {
  const [currentForm, setCurrentForm] = useState<FormType>('login');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  const getTransform = () => {
    switch(currentForm) {
      case 'login': 
        return "translateZ(-156px) rotateY(0deg)";
      case 'signup': 
        return "translateZ(-156px) rotateY(-90deg)";
      default: 
        return "translateZ(-156px) rotateY(0deg)";
    }
  };

  return (
    <div>
      {/* Navigation */}
      <div className="nav">
        <ul>
          <li onClick={() => setCurrentForm('login')}>Sign In</li>
          <li onClick={() => setCurrentForm('signup')}>Sign up</li>
        </ul>
      </div>

      {/* Prism Container */}
      <div className="wrapper">
        <div 
          className="rec-prism" 
          style={{ 
            transform: getTransform(),
            transition: 'transform 0.5s ease-in'
          }}
        >
          {/* Login Face*/}
          <div className="face face-front">
            <LoginFace 
              onSubmit={handleSubmit}
              onForgotPassword={() => {
              console.log('Forgot password clicked');
              }}
              onSignup={() => setCurrentForm('signup')}
            />
          </div>

          {/* Signup Face */}
          <div className="face face-right">
            <RegisterFace 
              onSubmit={handleSubmit}
              onLogin={() => setCurrentForm('login')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}