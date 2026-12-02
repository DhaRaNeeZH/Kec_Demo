import { Link, useNavigate } from "react-router-dom";
import { FaAmazon } from "react-icons/fa";
export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark px-4"
      style={{ font: "'Amazon Ember', Arial, sans-serif" }}
    >
      {/* Custom Amazon-style KAADUGAL Logo */}
      <Link
        className="navbar-brand d-inline-flex flex-column align-items-center text-decoration-none py-0"
        to="/"
        style={{ lineHeight: 1 }}
      >
        <span
          style={{
            fontSize: "1.45rem",
            fontWeight: "700",
            letterSpacing: "-0.5px",
            color: "white",
          }}
        >
          KAADUGAL
        </span>

        {/* Amazon-style Orange Smile Arrow */}
        <svg
          xmlns="http://w3.org"
          viewBox="0 0 140 24"
          width="115"
          height="18"
          style={{ marginTop: "-3px" }}
          aria-hidden="true"
        >
          {/* Curved Smile */}
          <path
            d="M 12 6 Q 68 23 124 7"
            fill="none"
            stroke="#FF9900"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <path
            d="M 116 3 L 127 6 L 122 15"
            fill="none"
            stroke="#FF9900"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
      {/* Right-aligned Navigation Links */}
      <div className="ms-auto d-flex align-items-center gap-3">
        <Link className="nav-link text-light" to="/">
          Products
        </Link>
        {user ? (
          <>
            <Link
              className="nav-link text-light d-flex align-items-center gap-1"
              to="/cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
              </svg>
              <span>Cart</span>
            </Link>
            {user?.user?.isAdmin && (
              <Link className="nav-link text-warning" to="/admin">
                Admin Panel
              </Link>
            )}
            <span className="text-light small">Hi, {user?.user?.name}</span>
            <button
              className="btn btn-danger btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-outline-success" to="/login">
              Login
            </Link>
            <Link className="btn btn-outline-primary btn-sm" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
