import { useAppSelector } from "../../../app/hook";
import type { ILandingPages } from "../../../Data/templates";
import type { Employee } from "../../../types";
import EmployeeTable from "../../UI/employeesTable";
import TemplateCard from "../templateCard";

interface SummaryModalProps {
    open: boolean;
    onClose: () => void;
    selectedTemplate: ILandingPages | null;
}

const SummaryModal = ({
    open,
    onClose,
    selectedTemplate,
}: SummaryModalProps) => {
    const modalSelections = useAppSelector((state) => state.modalSelections);
    const training = useAppSelector((state) => state.training);
    const scheduling = useAppSelector((state) => state.scheduling);

    if (!open) return null;

    const allSelectedEmployees: Employee[] = Object.values(
        modalSelections.selectedEmployees
    ).flat();

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-[90%] max-w-5xl overflow-y-auto rounded-2xl bg-bg-card p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-secondary-ob pb-4">
                    <h2 className="text-2xl font-bold">Simulation Summary</h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-xl font-bold"
                    >
                        ✕
                    </button>
                </div>

                <div className="mt-6 space-y-8">
                    <section>
                        <h3 className="mb-3 text-lg font-semibold">
                            Campaign Information
                        </h3>

                        <table className="w-full overflow-hidden rounded-lg border border-secondary-ob">
                            <tbody>
                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Name
                                    </td>
                                    <td className="p-3">
                                        {selectedTemplate
                                            ? `${selectedTemplate.name} Simulation`
                                            : "No template selected"}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-semibold">
                            Selected Employees
                        </h3>

                        {allSelectedEmployees.length > 0 ? (
                            <EmployeeTable
                                data={allSelectedEmployees}
                                selectable={false}
                            />
                        ) : (
                            <p className="text-gray-400">
                                No employees selected
                            </p>
                        )}
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-semibold">
                            Selected Template
                        </h3>

                        {selectedTemplate ? (
                            <div className="w-full overflow-hidden rounded-lg border border-secondary-ob">
                                <TemplateCard
                                    key={selectedTemplate.id}
                                    template={selectedTemplate}
                                    onShow={() => {}}
                                    onChoose={() => ""}
                                />
                            </div>
                        ) : (
                            <div className="rounded-lg border border-secondary-ob p-4 text-gray-400">
                                No template selected
                            </div>
                        )}
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-semibold">Training</h3>

                        <table className="w-full overflow-hidden rounded-lg border border-secondary-ob">
                            <tbody>
                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Trigger Latency
                                    </td>
                                    <td className="p-3">
                                        {training.triggerLatency ||
                                            "Not specified"}
                                    </td>
                                </tr>

                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Enrollment Rule
                                    </td>
                                    <td className="p-3">
                                        {training.enrollmentTriggerRule ||
                                            "Not specified"}
                                    </td>
                                </tr>

                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Assigned Course
                                    </td>
                                    <td className="p-3">
                                        {training.assignedMicroCourse ||
                                            "Not specified"}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="bg-bg-card p-3 font-medium">
                                        Invitation Preview
                                    </td>
                                    <td className="p-3">
                                        {training.enrollmentInvitationPreview ||
                                            "Not specified"}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>

                    <section>
                        <h3 className="mb-3 text-lg font-semibold">
                            Scheduling
                        </h3>

                        <table className="w-full overflow-hidden rounded-lg border border-secondary-ob">
                            <tbody>
                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Deployment Method
                                    </td>
                                    <td className="p-3">
                                        {scheduling.deploymentMethod ||
                                            "Not specified"}
                                    </td>
                                </tr>

                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Launch Schedule
                                    </td>
                                    <td className="p-3">
                                        {scheduling.launchSchedule ||
                                            "Not specified"}
                                    </td>
                                </tr>

                                <tr className="border-b border-secondary-ob">
                                    <td className="bg-bg-card p-3 font-medium">
                                        Launch Date
                                    </td>
                                    <td className="p-3">
                                        {scheduling.launchDate
                                            ? new Date(
                                                  scheduling.launchDate
                                              ).toLocaleDateString()
                                            : "Not specified"}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="bg-bg-card p-3 font-medium">
                                        Campaign Duration
                                    </td>
                                    <td className="p-3">
                                        {scheduling.campaignDuration ||
                                            "Not specified"}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default SummaryModal;