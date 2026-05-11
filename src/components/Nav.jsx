import { Link } from "react-router-dom";
export default function Nav() {
  return (
    <>
      <div className="container d-flex justify-content-between py-3">
        <div>
          <nav>
            <div className="links">
              <Link to="/" className="nav-link">
                MyShoppingSite
              </Link>
            </div>
          </nav>
        </div>
        <div>
          <input type="text" placeholder="Search" />
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/wishlist">
            <i className="bi bi-heart px-3"></i>
          </Link>
          <Link to="/cart" style={{ textDecoration: "none" }}>
            <i className="bi bi-cart px-1"></i>
            <span>Cart</span>
          </Link>
          <Link to="/userprofile" className="text-decoration-none px-4">
            My Profile
          </Link>
        </div>
      </div>
    </>
  );
}
