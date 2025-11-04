import { convertEnumToString } from "@/libs/utils";
import { useEffect, useRef, useState } from "react";

type DropdownFilterProps = {
  arrayOptions: any[];
  label: string;
  onSelect: (selected: string) => void;
};

const DropdownFilterButton = ({ ...props }: DropdownFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionSelect = (option: string) => {
    setIsOpen(false);
    props?.onSelect(option); // Call the parent’s callback with the selected option
  };

  return (
    <>
      <button
        id="dropdownDefaultButton"
        onClick={toggleDropdown}
        className="flex flex-row justify-between w-full pr-[20px]"
        type="button"
      >
        <div>{props.label}</div>
        <svg
          className="w-2.5 h-2.5 ms-3"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>

      <div
        ref={dropdownRef}
        className={`z-10 absolute top-[40px] ${
          isOpen ? "block" : "hidden"
        } bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}
      >
        <ul
          className="py-2 text-sm text-gray-700 dark:text-gray-200"
          aria-labelledby="dropdownDefaultButton"
        >
          {props.arrayOptions.map((option, index) => (
            <li
              key={option.id}
              className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white capitalize font-semibold cursor-pointer"
              role="button"
              tabIndex={0}
              onClick={() => handleOptionSelect(option)}
            >
              {convertEnumToString(option)}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default DropdownFilterButton;
