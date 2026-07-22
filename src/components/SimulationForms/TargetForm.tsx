import FormCard from "../UI/FormCard";
import PopUp from "../UI/Popup";
import Button from "../UI/button";
import DepartmentCard from "../UI/DepartmentCard";
import SelectionModal from "../UI/modal";
import { AudienceScopingCard } from "../../Data";
import { employees, departments } from "../../Data/employeesData";
import { useState } from "react";
import { NavLink } from "react-router";
import { useAppDispatch } from "../../app/hook";
import { setDepartmentEmployees } from "../../app/features/simulationforms/modalSlicer";
import type { ModalType } from "../../types";
import type { Departments } from "../../app/features/simulationforms/modalSlicer";

const TargetForm = () => {
  const dispatch = useAppDispatch();
  const [selectedDepartment, setSelectedDepartment] =
    useState<Departments | "">("");

  const [activeModal, setActiveModal] = useState<ModalType | null>(null);

  const filteredEmployees = employees.filter(
    (employee) => employee.department === selectedDepartment
  );

  const AudienceScopingCards = AudienceScopingCard.map((item, index) => (
    <FormCard
      key={index}
      backgroundcolor={item.backgroundcolor}
      icon={item.icon}
      title={item.title}
      subtitle={item.subtitle}
    />
  ));

  return (
    <>
      <form className="p-5 my-8 border rounded-2xl border-secondary-ob">
        <h3 className="text-2xl font-bold">Audience Configuration</h3>

        <div className="py-5">
          <h3>Audience Scoping</h3>

          <div className="grid grid-cols-3 mt-4 space-x-5">
            {AudienceScopingCards}
          </div>
        </div>

        <PopUp />

        <div className="py-5">
          <h3 className="text-lg font-medium">
            Department / Group Selection
          </h3>

          <div className="grid grid-cols-4 gap-5 mt-4">
            {departments.map((department) => (
              <DepartmentCard
                key={department}
                title={department}
                onClick={() => {
                  setSelectedDepartment(department);
                  setActiveModal("department");

                } } />
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <Button className="w-4/5">
            <NavLink to="Configuration">Next</NavLink>
          </Button>

          <button
            type="button"
            className="w-1/5 text-center cursor-pointer"
          >
            Save as Draft
          </button>
        </div>
      </form>

      <SelectionModal
        open={activeModal === "department"}
        title={selectedDepartment}
        data={filteredEmployees}
        onCancel={() => setActiveModal(null)}
        onConfirm={(selectedEmployees) => {
          if (!selectedDepartment) return;

          dispatch(
            setDepartmentEmployees({
              department: selectedDepartment,
              employees: selectedEmployees,
            })
          );

          setActiveModal(null);
        }}
      />
    </>
  );
};

export default TargetForm;