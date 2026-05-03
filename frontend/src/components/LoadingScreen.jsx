import { Vote } from 'lucide-react';
import './LoadingScreen.css';

export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading">
      <div className="loading-screen__icon animate-float">
        <Vote size={40} />
      </div>
      <div className="loading-screen__dots" aria-hidden="true">
        <span /><span /><span />
      </div>
    </div>
  );
}
