"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { Label } from "@/src/components/ui/label";

export type FilterOption = {
  id: string;
  label: string;
};

export default function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: FilterOption[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  const groupId = useId();

  if (!options.length) return null;

  return (
    <details open className="group border-b border-border py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-medium uppercase tracking-widest text-primary [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <ChevronDown
          className="size-4 shrink-0 text-accent transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <fieldset className="mt-5 max-h-72 space-y-3 overflow-y-auto overscroll-contain pr-2">
        <legend className="sr-only">{title}</legend>
        {options.map((option) => {
          const inputId = `${groupId}-${option.id}`;
          const isChecked = selected.includes(option.id);

          return (
            <div key={option.id} className="flex items-center gap-3">
              <input
                id={inputId}
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(option.id)}
                className="size-4 shrink-0 cursor-pointer rounded border-border accent-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
              <Label
                htmlFor={inputId}
                className="cursor-pointer text-xs font-normal leading-6 text-secondary"
              >
                {option.label}
              </Label>
            </div>
          );
        })}
      </fieldset>
    </details>
  );
}