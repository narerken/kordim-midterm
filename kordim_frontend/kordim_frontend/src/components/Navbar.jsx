import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-dark shadow">
      <div className="container">
        <Link to="/" className="navbar-brand fw-bold fs-3">
          <img
            src="src/assets/logo.png"
            alt="logo"
            className="me-2 me-md-3"
            width={80}
            height={50}
            style={{
              width: 'clamp(50px, 8vw, 80px)',
              height: 'auto'
            }}
          />
        </Link>

        <div className="d-flex align-items-center">
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="btn btn-dark btn-sm"
            >
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-outline-dark btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-sm" style={{backgroundColor:'#74B4DA'}}>
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;