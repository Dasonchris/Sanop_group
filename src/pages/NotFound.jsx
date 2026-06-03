import { Link } from 'react-router-dom';
import './NotFound.css';


export default function NotFound() {
  return (
    <main className="notfound-main">
      <h1>404</h1>
      <p>Page not found. Return to the homepage or visit the About page.</p>
      <Link to="/" className="alefox-btn">
        <span className="alefox-btn__item"></span>
        <span className="alefox-btn__item"></span>
        <span className="alefox-btn__item"></span>
        <span className="alefox-btn__item"></span>
        Go Home
      </Link>
    </main>
  );
}
