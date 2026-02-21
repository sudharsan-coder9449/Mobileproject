import { useState } from "react";
import toast from "react-hot-toast";
import AuthLayout from "../components/AuthLayout";

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  color: 'var(--text)',
  fontSize: '12px',
  letterSpacing: '0.05em',
  fontFamily: "'DM Mono', monospace",
  outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle = {
  display: 'block',
  fontSize: '9px',
  letterSpacing: '0.25em',
  textTransform: 'uppercase',
  color: 'var(--text-dim)',
  marginBottom: '6px',
};

const Login = ({ setIsLoggedIn }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (savedUser && savedUser.username === username && savedUser.password === password) {
      toast.success("Welcome back!");
      setIsLoggedIn(true);
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <AuthLayout title="Welcome Back">
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={labelStyle}>Username</label>
          <input
            name="username"
            placeholder="Enter your username"
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = 'var(--gold)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Password</label>
          <div style={{ position: 'relative' }}>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              style={{ ...inputStyle, paddingRight: '44px' }}
              onFocus={e => e.target.style.borderColor = 'var(--gold)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--text-dim)',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '13px',
            background: 'var(--gold)',
            color: '#000',
            border: 'none',
            fontSize: '11px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            fontFamily: "'DM Mono', monospace",
            fontWeight: '500',
            cursor: 'pointer',
            marginTop: '8px',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >
          Sign In
        </button>

        <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text-dim)' }}>
          No account?{' '}
          <a href="/register" style={{ color: 'var(--gold)', textDecoration: 'none' }}>
            Create one
          </a>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;