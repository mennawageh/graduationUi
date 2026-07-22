
import { useState } from "react";
interface DepartmentCardProps {
  onClick: () => void;
  title: string;
}

const DepartmentCard = ({ onClick, title }: DepartmentCardProps) => {
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setActive(!active);
        onClick();
      }}
      className={`rounded-xl py-2 px-8 mt-4 border-l-4 border-b-4 transition
      ${
        active
          ? "bg-primary text-white border-primary"
          : "bg-bg-card border-text-secondary hover:bg-text-secondary"
      }`}
    >
      <h3 className="text-lg text-center">{title}</h3>
    </button>
  );
};

export default DepartmentCard;

