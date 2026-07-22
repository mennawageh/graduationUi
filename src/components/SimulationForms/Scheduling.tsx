import { schedulingFormData } from "../../Data";
import { useAppDispatch, useAppSelector } from "../../app/hook";
import { updateSchedulingField } from "../../app/features/simulationforms/schedulingSlicer";
import Button from "../UI/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SummaryModal from "../UI/finalModal";
import { addSimulation } from "../../app/features/simulationSlicer/simulationSlicer";

const Scheduling = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const selectedTemplate = useAppSelector(
    (state) => state.template.selectedTemplate
  );

  const scheduling = useAppSelector((state) => state.scheduling);

  const modalSelections = useAppSelector(
    (state) => state.modalSelections
  );

  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleLaunch = () => {
    const selectedEmployees = Object.values(
      modalSelections.selectedEmployees
    ).flat();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const launchDate = new Date(scheduling.launchSchedule);
    launchDate.setHours(0, 0, 0, 0);

    const status: "Active" | "Completed" | "Paused" | "Scheduled" =
      launchDate.getTime() === today.getTime()
        ? "Active"
        : launchDate.getTime() > today.getTime()
          ? "Scheduled"
          : "Completed";

    const simulation = {
      id: crypto.randomUUID(),
      name: selectedTemplate?.name || "Untitled Simulation",
      launchDate: scheduling.launchSchedule,
      users: selectedEmployees.length,
      clickRate: 0,
      status,
    };
    console.log(simulation);

    dispatch(addSimulation(simulation));

    setConfirmOpen(false);
    navigate("/dashboard/Simulations");
  };

  return (
    <>
      <form className="my-8 rounded-2xl border border-secondary-ob p-5">
        <div className="mb-10 flex justify-between">
          <h3 className="text-2xl font-bold">
            Training Automation & Enrollment
          </h3>

          <Button
            text="Preview"
            type="button"
            onClick={() => setOpen(true)}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {schedulingFormData.map((field) => (
            <div key={field.name} className={field.width}>
              <label className="mb-2 block font-medium">
                {field.label}
              </label>

              {field.type === "select" ? (
                <select
                  className="h-12 w-full rounded-lg border border-secondary-ob px-3"
                  value={scheduling[field.name as keyof typeof scheduling] || ""}
                  onChange={(e) =>
                    dispatch(
                      updateSchedulingField({
                        key: field.name as keyof typeof scheduling,
                        value: e.target.value,
                      })
                    )
                  }
                >
                  <option value="">{field.placeholder}</option>

                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="datetime-local"
                  className="h-12 w-full rounded-lg border border-secondary-ob px-3 text-white"
                  value={scheduling[field.name as keyof typeof scheduling] || ""}
                  onChange={(e) =>
                    dispatch(
                      updateSchedulingField({
                        key: field.name as keyof typeof scheduling,
                        value: e.target.value,
                      })
                    )
                  }
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-between">
          <Button
            className="w-4/5"
            type="button"
            onClick={() => setConfirmOpen(true)}
          >
            Launch Simulation
          </Button>

          <button type="button" className="w-1/5 text-center">
            Save as Draft
          </button>
        </div>
      </form>

      <SummaryModal
        open={open}
        onClose={() => setOpen(false)}
        selectedTemplate={selectedTemplate}
      />

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-96 rounded-2xl bg-bg-card p-6">
            <h2 className="text-xl font-bold">Launch Simulation</h2>

            <p className="mt-3 text-gray-400">
              Are you sure you want to launch this simulation?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="border px-4 py-2 rounded-lg"
              >
                Cancel
              </button>

              <Button
                text="Launch"
                type="button"
                onClick={handleLaunch}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Scheduling;
