import { useEffect } from 'react';
import { useNavigate } from '../userRouter.jsx';
import { assetPath } from '../utils/assetPath.js';

export default function LoadingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login'), 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="loading-page">
      <div className="loading-card" role="status" aria-live="polite">
        <div className="logo-ring">
          <img src={assetPath('logo_12.png')} alt="HotTalk logo" />
        </div>
        <div className="dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}
