import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import './SignInForm.css';

export default function SignInForm({ isOpen, onClose, onSignUp }) {
  const { signIn } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    const result = signIn(email, password);
    
    if (result.success) {
      alert(`Welcome back, ${result.user.firstName}!`);
      setEmail('');
      setPassword('');
      onClose();
    } else {
      setError(result.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="signin-overlay" onClick={onClose}>
      <div className="signin-form" onClick={(e) => e.stopPropagation()}>
        <div className="signin-header">
          <h2>Sign In</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
          
          <button type="submit" className="signin-btn">Sign In</button>
        </form>
        
        <div className="signin-footer">
          <p>Don't have an account? <a href="#" onClick={(e) => {
            e.preventDefault();
            onSignUp();
          }}>Sign up</a></p>
        </div>
      </div>
    </div>
  );
}











