import { useState, useMemo } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import "./CustomCalender.css";

const CustomCalender = ({ onDateChange }) => {
  const today = useMemo(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);

  const [selected, setSelected] = useState(today);

  const handleDateSelect = (date) => {
    setSelected(date);
    onDateChange?.(date);
  };

  return (
    <DayPicker
      mode="single"
      selected={selected}
      onSelect={handleDateSelect}
      disabled={[
        { before: today },        // Disable past dates
        { dayOfWeek: [0, 6] }     // Disable weekends
      ]}
    />
  );
};

export default CustomCalender;
