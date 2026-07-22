import FormCard from "../UI/FormCard";
import Button from "../UI/button";
import { EnrollmentStrategyCard, trainingFormData } from "../../Data";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hook";
import { updateTrainingField } from "../../app/features/simulationforms/training";

const Traninig = () => {
  const dispatch = useAppDispatch();
  const training = useAppSelector((state) => state.training);

  const EnrollmentStrategyCards = EnrollmentStrategyCard.map((item, indx) => (
    <FormCard
      key={indx}
      backgroundcolor={item.backgroundcolor}
      icon={item.icon}
      title={item.title}
      subtitle={item.subtitle}
    />
  ));

  return (
    <>
      <form className="p-5 border border-secondary-ob rounded-2xl my-8">
        <h3 className="font-bold text-2xl">
          Training Automation & Enrollment
        </h3>

        <div className="py-5">
          <h3>Enrollment Strategy</h3>

          <div className="grid grid-cols-3 space-x-5 mt-4">
            {EnrollmentStrategyCards}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {trainingFormData.map((field) => (
            <div key={field.name} className={field.width}>
              <label className="block mb-2 text-lg font-medium">
                {field.label}
              </label>

              {field.type === "select" ? (
                <select
                  className="w-full h-12 border border-secondary-ob rounded-lg p-3 focus:outline-primary"
                  value={
                    training[field.name as keyof typeof training] ?? ""
                  }
                  onChange={(e) =>
                    dispatch(
                      updateTrainingField({
                        key: field.name as keyof typeof training,
                        value: e.target.value,
                      })
                    )
                  }
                >
                  <option value="" disabled >
                    {field.placeholder}
                  </option>

                  {field.options?.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="text-primary"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <textarea
                  rows={5}
                  className="w-full text-secondary border border-secondary-ob rounded-lg p-3 resize-none focus:outline-primary"
                  placeholder={field.placeholder}
                  value={
                    training[field.name as keyof typeof training] ?? ""
                  }
                  onChange={(e) =>
                    dispatch(
                      updateTrainingField({
                        key: field.name as keyof typeof training,
                        value: e.target.value,
                      })
                    )
                  }
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-7">
          <Button className="w-4/5">
            <Link to="/dashboard/Simulations/newSimulation/Scheduling">
              Next
            </Link>
          </Button>

          <button
            type="button"
            className="text-center w-1/5 cursor-pointer"
          >
            Save as Draft
          </button>
        </div>
      </form>
    </>
  );
};

export default Traninig;