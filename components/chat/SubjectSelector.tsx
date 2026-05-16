"use client";

interface SubjectSelectorProps {
  subjects: string[];
  activeSubject: string;
  onSelect: (subject: string) => void;
}

export default function SubjectSelector({
  subjects,
  activeSubject,
  onSelect,
}: SubjectSelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
    >
      {subjects.map((subj) => (
        <button
          key={subj}
          onClick={() => onSelect(subj)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
            subj === activeSubject
              ? "bg-[#4A90D9] text-white shadow-sm"
              : "bg-[#F5F7FA] text-[#8C8C8C] hover:bg-[#E8E8E8]"
          }`}
        >
          {subj}
        </button>
      ))}
    </div>
  );
}
