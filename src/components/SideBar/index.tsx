import { navItems } from "../../Data";
import { useState, type FC } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../../assets/logo.svg";

const Sidebar: FC = () => {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const handleActive = ({ isActive }: { isActive: boolean }) =>
    ` rounded-lg transition-all block ${
      isActive
        ? "bg-white text-bg-card"
        : "hover:bg-white hover:text-bg-card"
    }`;

  return (
    <aside className="h-screen w-1/6 shrink-0 flex flex-col border-r border-secondary-ob text-secondary">
      <div className="w-25">
        <Link to="/">
          <img src={Logo} alt="Logo" />
        </Link>
      </div>

      <nav className="flex-1 px-4">
        {navItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-8">
            <h3 className="text-sm mb-2">{section.heading}</h3>

            <ul className="space-y-1">
              {section.items.map((item, itemIndex) => {
                const hasChildren = !!item.children?.length;
                const key = `${sectionIndex}-${itemIndex}`;
                const isOpen = openIndex === key;

                return (
                  <li key={key}>
                    <NavLink
                      to={item.href ?? "/"}
                      end
                      className={handleActive}
                    >
                      <div className="flex items-center justify-between cursor-pointer p-2 rounded-lg">
                        <div className="flex items-center gap-2">
                          {item.icon}
                          <span>{item.label}</span>
                        </div>

                        {hasChildren && (
                          <span
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();

                              setOpenIndex(isOpen ? null : key);
                            }}
                          >
                            {isOpen ? item.upicon : item.downIcon}
                          </span>
                        )}
                      </div>
                    </NavLink>

                    {hasChildren && isOpen && (
                      <ul className="pl-4 mt-2 space-y-1">
                        {item.children!.map((child, i) => (
                          <li key={i}>
                            <NavLink
                              to={child.href ?? "#"}
                              end
                              className={({ isActive }) =>
                                `block p-2 rounded-lg transition-all ${
                                  isActive
                                    ? "bg-white text-bg-card"
                                    : "hover:bg-white hover:text-bg-card"
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar 