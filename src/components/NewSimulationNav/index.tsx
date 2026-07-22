import { NavLink } from "react-router-dom";
import { NewSimulationNav } from "../../Data";

const NewNav = () => {
  const handleActive = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg  transition-all ${
      isActive
        ? "bg-white text-bg-card"
        : "hover:bg-white hover:text-bg-card"
    }`;

  const NavItems = NewSimulationNav.map((item, idx) => (
    <li key={idx}>
      <NavLink to={item.href} end className={handleActive}>
        {item.item}
      </NavLink>
    </li>
  ));

  return (
    <ul className="bg-bg-card rounded-xl flex text-lg py-3 px-6 text-secondary items-center justify-between">
      {NavItems}
    </ul>
  );
};

export default NewNav;