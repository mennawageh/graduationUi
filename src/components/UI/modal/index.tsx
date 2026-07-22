import { useEffect, useState } from "react";
import EmployeeTable from "../employeesTable";
//import { employees } from "../../../Data/employeesData";
import {type  Employee } from "../../../types";


interface SelectionModalProps {
  open: boolean;
  title: string;
  data: Employee[];
  selected?: Employee[];
  onCancel: () => void;
  onConfirm: (selected: Employee[]) => void;
}

const SelectionModal = ({
  open,
  title,
  data,
  onCancel,
  onConfirm,
}: SelectionModalProps) => {
  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    if (!open) {
      setSelectedEmployees([]);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">

      <div className="w-[90%] max-w-7xl rounded-2xl bg-bg-card shadow-2xl">
        <div className="border-b px-6 py-4">
          <h2 className="text-2xl font-bold">
            {title}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Select one or more employees.
          </p>
        </div>

        <div className="p-6">
          <EmployeeTable
            data={data}
            onSelectionChange={setSelectedEmployees}
          />
        </div>
        <div className="flex items-center justify-between border-t px-6 py-4">
          <span className="text-sm text-gray-500">
            {selectedEmployees.length} employee(s) selected
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-gray-300 px-6 py-2 hover:bg-primary"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={selectedEmployees.length === 0}
              onClick={() => onConfirm(selectedEmployees)}
              className="rounded-lg bg-primary px-6 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SelectionModal;