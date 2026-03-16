import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav>
      <Link to="/home">Home</Link> |{' '}
      <Link to="/register">Register</Link>
    </nav>
  );
}

export default NavBar;