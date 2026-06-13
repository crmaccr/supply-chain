import { useState, useEffect } from "react";
import * as Popover from "@radix-ui/react-popover";

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date, n) {
  return new Date(date.getFullYear(), date.getMonth() + n, 1);
}

function formatISO(date) {
  return date.toISOString().slice(0, 10);
}

function formatDisplay(date) {
  return date.toLocaleDateString();
}

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function DatePicker({ value, onChange }) {
  const initial = value ? new Date(value) : new Date();
  const [open, setOpen] = useState(false);
  const [cursorMonth, setCursorMonth] = useState(startOfMonth(initial));

  useEffect(() => {
    if (value) {
      setCursorMonth(startOfMonth(new Date(value)));
    }
  }, [value]);

  const year = cursorMonth.getFullYear();
  const month = cursorMonth.getMonth();
  const firstDay = startOfMonth(cursorMonth).getDay();
  const total = daysInMonth(year, month);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= total; d++) cells.push(new Date(year, month, d));

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="w-full border border-gray-200 rounded-lg px-3 py-2 text-left">
        {value ? formatDisplay(new Date(value)) : formatDisplay(new Date())}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="bg-white rounded-md shadow-lg p-3 mt-2">
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => setCursorMonth(addMonths(cursorMonth, -1))}
              className="px-2 py-1"
            >
              ◀
            </button>
            <div className="font-semibold">
              {cursorMonth.toLocaleString(undefined, {
                month: "long",
                year: "numeric",
              })}
            </div>
            <button
              type="button"
              onClick={() => setCursorMonth(addMonths(cursorMonth, 1))}
              className="px-2 py-1"
            >
              ▶
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="text-xs text-gray-500">
                {d}
              </div>
            ))}
            {cells.map((dt, idx) => (
              <div key={idx}>
                {dt ? (
                  <button
                    type="button"
                    onClick={() => {
                      onChange(formatISO(dt));
                      setOpen(false);
                    }}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-full hover:bg-gray-100"
                  >
                    {dt.getDate()}
                  </button>
                ) : (
                  <div />
                )}
              </div>
            ))}
          </div>
          <Popover.Close className="sr-only">Close</Popover.Close>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

export default DatePicker;
