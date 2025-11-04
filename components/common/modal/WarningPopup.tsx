import { useState } from "react";
import Loading from "../loading/Loading";
import type { ModalPropsType } from "@/types/common";

const WarningPopup = ({ ...props }: ModalPropsType) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleCloseModal = () => {
    props.onCancle();
  };

  const handleConfirm = () => {
    setIsLoading(true);
    props.onFinish();

    setTimeout(() => {
      setIsLoading(false);
      handleCloseModal();
    }, 750);
  };

  return (
    <>
      <div
        id="popup-modal"
        // tabIndex="-1"
        className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div
          className="relative p-4 w-full max-w-md max-h-full"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 999
          }}
        >
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            <div className="p-4 md:p-5 text-center">
              <svg
                className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 20"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                {props.content}
              </h3>
              <button
                data-modal-hide="popup-modal"
                type="button"
                className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
                onClick={handleConfirm}
              >
                {isLoading ? <Loading /> : <span>Yes, I&apos;m sure</span>}
              </button>
              <button
                data-modal-hide="popup-modal"
                type="button"
                className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                onClick={handleCloseModal}
              >
                No, cancel
              </button>
            </div>
          </div>
        </div>

        <div className={props.isOpen ? 'body-filter' : undefined}></div>
      </div>
    </>
  );
};

export default WarningPopup;
