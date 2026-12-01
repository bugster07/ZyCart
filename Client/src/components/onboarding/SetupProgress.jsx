
import { Check } from "lucide-react";

const steps = [
  "Store Details",
  "Business Info",
  "Store URL",
  "Choose Theme",
];

function SetupProgress({ activeStep = 1 }) {
  return (
    <div className="w-full">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const number = index + 1;
          const completed = number < activeStep;
          const active = number === activeStep;

          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                    completed
                      ? "bg-[#1746F5] text-white"
                      : active
                      ? "border-2 border-[#1746F5] bg-white text-[#1746F5]"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {completed ? <Check size={17} /> : number}
                </div>

                <span
                  className={`mt-2 hidden whitespace-nowrap text-[11px] sm:block ${
                    active
                      ? "font-semibold text-[#1746F5]"
                      : "text-slate-400"
                  }`}
                >
                  {step}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-2 mb-5 h-[2px] flex-1 ${
                    completed ? "bg-[#1746F5]" : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SetupProgress;
