import EmployeeTable from "../components/UI/employeesTable";
import { employees } from "../Data/employeesData";

const EmployeesPage = () => {
  return (
    <div className="p-8 h-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Employees</h2>
        <p className="mt-2 text-gray-500">
          Employees List
        </p>
      </div>

      <div className="rounded-2xl bg-bg-card shadow-lg p-6">
        <EmployeeTable
          data={employees}
          selectable={false}
          scrollable={false}
        />
      </div>
    </div>
  );
};

export default EmployeesPage;