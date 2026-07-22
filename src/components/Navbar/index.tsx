import Logo from "../../assets/logo.svg";
import Button from "../UI/button";
import { Navitems } from "../../Data";

import { Link ,useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLoginClick = () => {
    navigate("/", { state: { scrollTo: "login-form" } });
  };

  return (
    <nav className="px-16 py-4 relative">
      <div className="flex items-center justify-between">

        <Link to="/">
          <img src={Logo} alt="logo" className="size-30" />
        </Link>

        <ul className="hidden md:flex gap-8 text-lg font-bold">
          {Navitems.map((item) => (
            <li key={item.id}>
              <Link to={item.href}>{item.item}</Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Button type={"button"} text={"Log In"} onClick={handleLoginClick} />
          </div>
        </div>
      </div>


    </nav>
  );
};

export default Navbar;