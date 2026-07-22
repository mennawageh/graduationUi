import { useState } from "react";
import Calendar from "react-calendar";
import type { CalendarProps } from "react-calendar";
import "./index.css"

const Calender = () => {
  const [value, setValue] = useState<Date | null>(new Date());

  const handleChange: CalendarProps["onChange"] = (value) => {
    if (value instanceof Date) {
      setValue(value);
    }
  };

  return (
    <>
    <h3 className="font-bold text-2xl pb-4">Simulation Calender</h3>
    <div className="bg-white text-background rounded-2xl p-4 shadow ">
      <Calendar
        value={value}
        onChange={handleChange}
        showNeighboringMonth={false}
        next2Label={null}
        prev2Label={null}
        showFixedNumberOfWeeks={false}
      />
    </div>
    
    </>
    
  );
};

export default Calender;