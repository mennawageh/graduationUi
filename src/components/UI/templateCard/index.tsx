import { IoTimeOutline } from "react-icons/io5";
import { IoMdBookmarks } from "react-icons/io";
import Button from "../button";
import type { ILandingPages } from "../../../Data/templates";
import { useState } from "react";

interface SimulationCardProps {
  template: ILandingPages;
  onShow: (template: ILandingPages) => void;
  onChoose: (template: ILandingPages) => void;
}

const SimulationCard = ({
  template,
  onShow,
  onChoose,
}: SimulationCardProps) => {
  const [active, setActive] = useState(false);

  return (
    <div
      className={`${
        active ? "bg-primary" : "bg-bg-card"
      } h-fit rounded-xl border border-text-secondary p-4`}
    >
      <div className="h-45 rounded-lg border overflow-hidden relative">
        <iframe
          src={template.file}
          className="absolute top-0 left-0 w-[250%] h-[250%] scale-[0.4] origin-top-left pointer-events-none"
          title={template.name}
        />
      </div>

      <div>
        <div className="text-xs text-secondary flex justify-between pt-4">
          <p>{template.diffcult}</p>
        </div>

        <div className="pt-2">
          <h2 className="text-lg font-medium">
            {template.name}
          </h2>

          <div className="flex gap-2 items-center text-sm text-secondary">
            <div className="flex items-center gap-1">
              <IoTimeOutline />
              <p>{template.Time}</p>
            </div>

            <div className="flex items-center gap-1">
              <IoMdBookmarks />
              <p>{template.diffcult}</p>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Button
            text="Show Template"
            type="button"
            className="w-full"
            onClick={() => onShow(template)}
          />

          <Button
            text="Choose Template"
            type="button"
            className="w-full mt-4"
            onClick={() => {
              setActive(true);
              onChoose(template);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SimulationCard;