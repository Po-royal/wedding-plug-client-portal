import { Link, useNavigate } from 'react-router-dom';
import logo from '../../../assets/logo.svg';
import '../MobileScreens.css';

export function Header({ title = '', back = false }: { title?: string; back?: boolean }) {
  const navigate = useNavigate();

  return (
    <div className="wp-header">
      {back ? (
        <button className="wp-icon-btn" type="button" onClick={() => navigate(-1)}>
          <span aria-hidden="true">&#8249;</span>
        </button>
      ) : (
        <Link className="wp-icon-btn" to="/">
          <span aria-hidden="true">&#9776;</span>
        </Link>
      )}
      <div className="wp-header-title">{title}</div>
      <Link className="wp-icon-btn" to="/notifications" aria-label="Notifications">
        <span aria-hidden="true">!</span>
      </Link>
    </div>
  );
}

export function LogoHeader() {
  return <img src={logo} className="wp-logo" alt="Wedding Plug Tz" />;
}
