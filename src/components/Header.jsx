import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold bg-black">MyApp</h1>
        <ul className="flex gap-4">
          <li>
            <NavLink to="/home" className={({ isActive }) => isActive ? "underline" : ""}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "underline" : ""}>
              Login
            </NavLink>
          </li>
          <li>
            <NavLink to="/register" className={({ isActive }) => isActive ? "underline" : ""}>
              Register
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
