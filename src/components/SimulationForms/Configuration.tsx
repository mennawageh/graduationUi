import FormCard from "../UI/FormCard";
import Button from "../UI/button";
import TemplateCard from "../UI/templateCard";
import { AttackVectorCard } from "../../Data";
import { NavLink } from "react-router";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hook";
import { setSelectedTemplate } from "../../app/features/simulationforms/templateSlicer";
import { landingPages, type ILandingPages } from "../../Data/templates";
import TemplatePreviewModal from "../UI/previewModal";

const Configuration = () => {
  const dispatch = useAppDispatch();

  // Preview فقط
  const [previewTemplate, setPreviewTemplate] =
    useState<ILandingPages | null>(null);

  const AttackVectorCards = AttackVectorCard.map((item, indx) => (
    <FormCard
      key={indx}
      backgroundcolor={item.backgroundcolor}
      icon={item.icon}
      title={item.title}
      subtitle={item.subtitle}
    />
  ));
const selectedTemplate = useAppSelector(
  (state) => state.template.selectedTemplate
);
console.log("Configuration:", selectedTemplate);
  return (
    <>
      <form className="p-5 border border-secondary-ob rounded-2xl my-8">
        <h3 className="font-bold text-2xl">
          Campaign Metadata
        </h3>

        <div className="py-5">
          <h3>Attack Vector</h3>

          <div className="grid grid-cols-3 space-x-5 mt-4">
            {AttackVectorCards}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium">
            Email Content Method{" "}
            <span className="text-red-500">*</span>
          </h3>

          <select className="w-full border text-secondary-ob border-secondary-ob rounded-lg h-14 hover:border-primary focus:outline focus:outline-primary my-4 p-3">
            <option value="Template">Template</option>
            <option value="Customize">Customize</option>
          </select>
        </div>

        <div className="grid grid-cols-4 gap-7 pb-6">
          {landingPages.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onShow={(template) => setPreviewTemplate(template)}
              onChoose={(template) => dispatch(setSelectedTemplate(template))}
            />
          ))}
        </div>

        <div className="flex justify-between">
          <Button className="w-4/5">
            <NavLink to="/dashboard/Simulations/newSimulation/Training">
              Next
            </NavLink>
          </Button>

          <button
            type="button"
            className="text-center w-1/5 cursor-pointer"
          >
            Save as Draft
          </button>
        </div>
      </form>

      <TemplatePreviewModal
        open={!!previewTemplate}
        title={previewTemplate?.name ?? ""}
        file={previewTemplate?.file ?? ""}
        onClose={() => setPreviewTemplate(null)}
      />
    </>
  );
};

export default Configuration;