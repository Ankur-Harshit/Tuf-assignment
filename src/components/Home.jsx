import { useState } from "react";
import dayjs from "dayjs";

const monthImages = {
  0: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  1: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
  2: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  3: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  4: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  5: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  6: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  7: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
  8: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  9: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  10: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce",
  11: "https://images.unsplash.com/photo-1482192505345-5655af888cc4",
};

export default function WallCalendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState("");

  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");

  const daysInMonth = [];
  const startDay = startOfMonth.day();

  for (let i = 0; i < startDay; i++) daysInMonth.push(null);
  for (let i = 1; i <= endOfMonth.date(); i++) {
    daysInMonth.push(dayjs(currentMonth).date(i));
  }

  const handleDateClick = (date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else {
      if (date.isBefore(startDate)) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    }
  };

  const isInRange = (date) => {
    if (!startDate || !endDate) return false;
    return date.isAfter(startDate) && date.isBefore(endDate);
  };

  const isSameDay = (d1, d2) => d1 && d2 && d1.isSame(d2, "day");

  return (
    <div className="w-full max-w-6xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border">
      <div className="relative h-64">
        <img
          src={monthImages[currentMonth.month()]}
          alt="month"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-4 left-6 text-white">
          <h2 className="text-3xl font-bold tracking-wide">
            {currentMonth.format("MMMM")}
          </h2>
          <p className="text-sm opacity-90">{currentMonth.format("YYYY")}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3">
        <div className="md:col-span-2 p-6">
          <div className="flex flex-wrap gap-2 justify-between items-center mb-4">
            <div className="flex gap-2">
              <select
                value={currentMonth.month()}
                onChange={(e) =>
                  setCurrentMonth(currentMonth.month(Number(e.target.value)))
                }
                className="border rounded-lg px-2 py-1 text-sm"
              >
                {[
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ].map((m, i) => (
                  <option key={i} value={i}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={currentMonth.year()}
                onChange={(e) =>
                  setCurrentMonth(currentMonth.year(Number(e.target.value)))
                }
                className="border rounded-lg px-2 py-1 text-sm"
              >
                {Array.from({ length: 10 }, (_, i) => 2020 + i).map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setCurrentMonth(currentMonth.subtract(1, "month"))
                }
                className="px-3 py-1 bg-gray-500 hover:bg-gray-200 rounded-lg text-sm"
              >
                ◀
              </button>
              <button
                onClick={() => setCurrentMonth(currentMonth.add(1, "month"))}
                className="px-3 py-1 bg-gray-500 hover:bg-gray-200 rounded-lg text-sm"
              >
                ▶
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-semibold text-gray-500 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 text-sm">
            {daysInMonth.map((date, idx) => {
              if (!date) return <div key={idx}></div>;

              const isStart = isSameDay(date, startDate);
              const isEnd = isSameDay(date, endDate);
              const inRange = isInRange(date);

              return (
                <div
                  key={idx}
                  onClick={() => handleDateClick(date)}
                  className={`cursor-pointer p-2 rounded-xl transition
                    ${isStart || isEnd ? "bg-blue-600 text-white font-semibold" : "text-gray-700"}
                    ${inRange ? "bg-blue-100" : ""}
                    hover:bg-blue-50`}
                >
                  {date.date()}
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-l p-6 bg-gray-50">
          <h3 className="font-semibold text-gray-700 mb-3">Notes</h3>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write something for this month..."
            className="w-full h-40 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
          />

          <div className="mt-4 text-xs text-gray-600 space-y-1">
            {startDate && <p>Start: {startDate.format("DD MMM YYYY")}</p>}
            {endDate && <p>End: {endDate.format("DD MMM YYYY")}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
