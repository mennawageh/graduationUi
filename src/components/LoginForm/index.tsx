import { forwardRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "../UI/button";
import { FormInputList } from "../../Data";
import { formSchema, type FormData } from "../../app/features/form/formSchema";
import { submitForm } from "../../app/features/form/formSlice";

const RgestrationForm = forwardRef<HTMLDivElement>((_props, ref) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });
  const onSubmit = async (data: FormData) => {
    try {
      dispatch(submitForm(data));
      navigate("/loading");
    } catch (error: any) {
      console.error("Operation failed:", error);
    }
  };
  return (
    <div ref={ref} className="h-fit m-16 bg-secondary rounded-3xl py-12 px-9">
      <div className="text-center pb-8 font-bold">
        <h2 className="text-text-secondary text-4xl pb-8">
          See How Your Teams Respond to Real-World Threats
        </h2>
        <p>
          Enter your details to unlock a personalized walkthrough of our AI simulation engine
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl px-4.5 py-12" >
        <div className="grid grid-cols-2 gap-4">
          {FormInputList.map((field) => (
            <div key={field.id} className={`${field.className} flex flex-col`}>
              <label className="text-primary py-3 text-lg font-normal">
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeHolder}
                {...register(field.name as keyof FormData)}
                className="border border-secondary-ob rounded-lg h-14 hover:border-primary focus:outline focus:outline-primary placeholder-gray-500 p-3 text-black"
              />
              {errors[field.name as keyof FormData] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field.name as keyof FormData]?.message}
                </p>
              )}
            </div>
          ))}
        </div>
        <Button type="submit" text="Run Live Simulation" className="w-full h-13.5 mt-8  " />
      </form>
    </div>
  );
});

export default RgestrationForm;