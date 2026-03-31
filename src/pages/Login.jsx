import { Flame, BarChart3, TrendingDown, Shield, Smartphone } from 'lucide-react';
import useAppStore from '../store/appStore';

export default function Login() {
  const { demoLogin } = useAppStore();

  return (
    <div className="login-page">
      {/* Background orbs */}
      <div className="login-page__bg-orb login-page__bg-orb--red" />
      <div className="login-page__bg-orb login-page__bg-orb--cyan" />
      <div className="login-page__bg-orb login-page__bg-orb--purple" />

      <div className="login-page__card">
        <div className="login-page__logo">
          <Flame size={36} color="white" />
        </div>

        <h1 className="login-page__title">
          <span className="text-gradient">FitToji</span>
        </h1>
        <p className="login-page__subtitle">
          Track your transformation. Visualize your progress.<br />
          Powered by your Google Sheets.
        </p>

        <button
          className="btn btn--google btn--lg"
          onClick={demoLogin}
          id="google-signin-btn"
          style={{ width: '100%' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" style={{ marginRight: '8px' }}>
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Sign in with Google
        </button>

        <div className="login-page__divider">or continue with demo</div>

        <button
          className="btn btn--primary btn--lg"
          onClick={demoLogin}
          id="demo-signin-btn"
          style={{ width: '100%' }}
        >
          <Flame size={18} />
          Try Demo Dashboard
        </button>

        <div className="login-page__features">
          <div className="login-page__feature">
            <div className="login-page__feature-icon" style={{ background: 'rgba(233, 69, 96, 0.12)' }}>
              <BarChart3 size={16} color="var(--accent-red)" />
            </div>
            <span>Visual dashboard from your Google Sheets trackers</span>
          </div>
          <div className="login-page__feature">
            <div className="login-page__feature-icon" style={{ background: 'rgba(76, 201, 240, 0.12)' }}>
              <TrendingDown size={16} color="var(--accent-cyan)" />
            </div>
            <span>Track weight, calories, protein & habits over time</span>
          </div>
          <div className="login-page__feature">
            <div className="login-page__feature-icon" style={{ background: 'rgba(82, 183, 136, 0.12)' }}>
              <Shield size={16} color="var(--accent-green-bright)" />
            </div>
            <span>Your data stays in your Google Drive — always</span>
          </div>
          <div className="login-page__feature">
            <div className="login-page__feature-icon" style={{ background: 'rgba(255, 214, 10, 0.12)' }}>
              <Smartphone size={16} color="var(--accent-yellow)" />
            </div>
            <span>Works on phone, tablet & desktop</span>
          </div>
        </div>
      </div>
    </div>
  );
}
