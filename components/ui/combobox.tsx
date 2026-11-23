"use client";

import { X } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";

const LIST_MAX = 240;

/** The edges of whatever clips the list: the nearest scrolling box (such as a modal), or the window. */
function clipEdges(element: HTMLElement) {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === "auto" || overflowY === "scroll" || overflowY === "hidden") {
      const rect = node.getBoundingClientRect();
      return { top: Math.max(rect.top, 0), bottom: Math.min(rect.bottom, window.innerHeight) };
    }
  }
  return { top: 0, bottom: window.innerHeight };
}
import { cn } from "@/lib/utils";

/**
 * A text field that suggests matches from `options` as you type, like the live
 * quote app's model and body type pickers. Arrow keys move through the list,
 * Enter picks, Escape closes, and the cross clears.
 */
export function Combobox({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  labelClassName,
  inputClassName,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  disabled?: boolean;
  labelClassName?: string;
  inputClassName?: string;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // Every word typed must appear somewhere, so "hilux sr5" finds the right one.
  const words = value.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = options.filter((option) => words.every((word) => option.toLowerCase().includes(word)));
  const showList = open && !disabled && matches.length > 0 && !(matches.length === 1 && matches[0] === value);

  // Keep the whole list on screen: open downwards when there's room inside the modal or window,
  // otherwise upwards, and never taller than the space on that side.
  const [placement, setPlacement] = useState<{ up: boolean; maxHeight: number }>({ up: false, maxHeight: LIST_MAX });
  useLayoutEffect(() => {
    if (!showList || !inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    const edges = clipEdges(inputRef.current);
    const below = edges.bottom - rect.bottom - 12;
    const above = rect.top - edges.top - 12;
    const up = below < Math.min(LIST_MAX, 160) && above > below;
    setPlacement({ up, maxHeight: Math.max(120, Math.min(LIST_MAX, up ? above : below)) });
  }, [showList]);

  const pick = (option: string) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <div className="relative">
      <label htmlFor={id} className={cn("block", labelClassName)}>
        {label}
      </label>
      {/* The list hangs off the field itself, so opening upwards sits just above it. */}
      <div className="relative mt-1">
        <input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-expanded={showList}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={showList ? `${id}-${active}` : undefined}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setOpen(true);
              setActive((index) => Math.min(index + 1, matches.length - 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((index) => Math.max(index - 1, 0));
            } else if (event.key === "Enter" && showList) {
              event.preventDefault();
              pick(matches[active]);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
          className={cn("pr-10 disabled:cursor-not-allowed disabled:opacity-50", inputClassName)}
        />
        {value && !disabled && (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              onChange("");
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-1 text-dark-grey/60 hover:bg-black/5 hover:text-dark-grey"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
        {showList && (
          <ul
            id={`${id}-list`}
            role="listbox"
            style={{ maxHeight: placement.maxHeight }}
            className={cn(
              "absolute inset-x-0 z-10 overflow-y-auto rounded-lg border border-black/15 bg-white py-1 text-left text-sm text-dark-grey shadow-lg",
              placement.up ? "bottom-full mb-1" : "top-full mt-1",
            )}
          >
            {matches.map((option, index) => (
              <li
                key={option}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === active}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(index)}
                onClick={() => pick(option)}
                className={cn("cursor-pointer px-3 py-2", index === active && "bg-light-grey")}
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
