import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
 const handleLogout = () => {
  localStorage.removeItem('auth');
  alert('Logged out successfully!');
  navigate('/login');
};


  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">ProductApp</Link>
      <div>
        <Link className="btn btn-outline-light me-2" to="/">Products</Link>
        <Link className="btn btn-outline-light me-2" to="/add">Add Product</Link>
        <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
