import { useEffect, useState, type ChangeEvent } from "react";
import { createPortal } from "react-dom";
import WarningPopup from "./WarningPopup";
import { editCustomerById } from "@/pages/api/customer/customerApi";
import type { Customer, ModalPropsType } from "@/types/common";

const UpdateCustomerModal = ({ ...props }: ModalPropsType) => {
  const [isOpenPopup, setIsOpenPopup] = useState({
    cancleChange: false,
    confirmChange: false,
  });
  const [initialData, setInitialData] = useState<Customer>();
  const [fieldValues, setFieldValues] = useState<Customer>();
  const [initialAcceptance, setInitialAcceptance] = useState<boolean>();
  const [isChanged, setIsChanged] = useState<Boolean>(false);

  useEffect(() => {
    setInitialData(props.data);
    setFieldValues(props.data);
    setInitialAcceptance(props.acceptanceStatus);
  }, [props.acceptanceStatus, props.data]);

  useEffect(() => {
    JSON.stringify(initialData) !== JSON.stringify(fieldValues) ||
      fieldValues?.isAccepted !== initialAcceptance
      ? setIsChanged(true)
      : setIsChanged(false);
  }, [initialAcceptance, fieldValues, initialData, props.acceptanceStatus]);

  const handleInputChange = async (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    if (type === "checkbox" && name === "customerAcceptance") {
      setFieldValues({ ...fieldValues, isAccepted: checked });
    } else {
      setFieldValues(
        (prev) =>
        ({
          ...prev,
          [name]: value,
        } as Customer)
      );
    }
  };

  //--------------------- CLOSE EDIT ACTIONS---------------------
  const handleCloseModal = () => {
    if (isChanged) {
      return setIsOpenPopup({ ...isOpenPopup, cancleChange: true });
    }
    handConfirmCloseEdit();
  };

  const handConfirmCloseEdit = () => {
    props.onCancle();
  };

  const handleOpenConfirmToEdit = () => {
    setIsOpenPopup({ ...isOpenPopup, confirmChange: true });
  };

  //---------------------EDIT ACTION---------------------
  const handleConfirmEditCustomer = async () => {
    if (!fieldValues || !fieldValues.id) {
      console.error("Invalid field values");
      return;
    }

    try {
      await editCustomerById(String(fieldValues.id), fieldValues);
      props.onCancle();
    } catch (error) {
      console.error("Error during update:", error);
    } finally {
      props.onFinish();
    }
  };

  return (
    <>
      <div
        id="authentication-modal"
        // tabindex="-1"
        aria-hidden="true"
        className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div
          className="relative p-4 w-full max-w-5xl max-h-full"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 999,
          }}
        >
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                UPDATE CUSTOMER
              </h3>
              <button
                type="button"
                className="end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-hide="authentication-modal"
                onClick={handleCloseModal}
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                {/* <span className="sr-only">Close modal</span> */}
              </button>
            </div>

            <div className="p-4 md:p-5">
              <form action="#">
                <div className="grid grid-cols-2 gap-[20px]">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Customer Name
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={fieldValues?.fullName}
                      type="text"
                      name="fullName"
                      id="fullName"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                      placeholder="Customer Name"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="title"
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Title
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={fieldValues?.title}
                      type="text"
                      name="title"
                      id="title"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                      placeholder="Enter title"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-[20px] mt-[16px]">
                  <div>
                    <label
                      htmlFor="company"
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Company
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={fieldValues?.company}
                      type="text"
                      name="company"
                      id="company"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                      placeholder="Enter company name"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Address
                    </label>
                    <input
                      onChange={handleInputChange}
                      value={fieldValues?.address}
                      type="text"
                      name="address"
                      id="address"
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                      placeholder="Enter address"
                      required
                    />
                  </div>
                </div>

                <div className="mt-[16px]">
                  <label
                    htmlFor="note"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Note
                  </label>
                  <input
                    onChange={handleInputChange}
                    value={fieldValues?.note}
                    type="text"
                    name="note"
                    id="note"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Enter note"
                    required
                  />
                </div>

                <div className="mt-[16px]">
                  <label
                    htmlFor="message"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Message
                  </label>
                  <textarea
                    onChange={handleInputChange}
                    value={fieldValues?.message}
                    rows={4}
                    name="message"
                    id="message"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Enter message"
                    style={{ resize: "none" }}
                    required={false}
                  />
                </div>

                <div className="mt-[16px]">
                  <label
                    htmlFor="linkedIn"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    linkedIn
                  </label>
                  <input
                    onChange={handleInputChange}
                    value={fieldValues?.linkedIn}
                    type="url"
                    name="linkedIn"
                    id="linkedIn"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Enter linkedIn profile URL"
                  />
                </div>

                <div className="mt-[16px]">
                  <label
                    htmlFor="extraNote"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Extra Note
                  </label>
                  <textarea
                    onChange={handleInputChange}
                    value={fieldValues?.extraNote}
                    rows={4}
                    name="extraNote"
                    id="extraNote"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    placeholder="Enter more note"
                    style={{ resize: "none" }}
                  />
                </div>

                <div className="flex mt-[16px]">
                  <div className="flex items-center h-5">
                    <input
                      id="acceptedDate"
                      type="checkbox"
                      checked={fieldValues?.isAccepted}
                      onChange={(e) =>
                        setFieldValues({
                          ...fieldValues,
                          isAccepted: e.target.checked,
                        })
                      }
                      className="w-7 h-7 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      style={{ transform: "translateY(30%)" }}
                    />
                  </div>
                  <div className="ms-2 text-sm">
                    <label
                      htmlFor="acceptedDate"
                      className="font-medium text-gray-900 dark:text-gray-300"
                    >
                      Customer Acceptance
                    </label>
                    <p
                      id="acceptedDate"
                      className="text-xs font-normal text-gray-500 dark:text-gray-300"
                    >
                      After clicking check, it will return the clicked date
                      (Accepted Date).
                    </p>
                  </div>
                </div>

                <div className="flex flex-row mt-[36px]">
                  <button
                    type="button"
                    className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    disabled={!isChanged}
                    style={
                      isChanged
                        ? undefined
                        : { backgroundColor: "#729FCF", cursor: "not-allowed" }
                    }
                    onClick={handleOpenConfirmToEdit}
                  >
                    Save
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
              </form>
            </div>
          </div>
        </div>

        <button
          onClick={handleCloseModal}
          className={props.isOpen ? "body-filter" : ""}
          type="button"
        >
          <span className="sr-only">Đóng modal</span>
        </button>
      </div>

      {isOpenPopup.cancleChange &&
        createPortal(
          <WarningPopup
            isOpen={isOpenPopup.cancleChange}
            onCancle={() => {
              setIsOpenPopup({ ...isOpenPopup, cancleChange: false });
            }}
            onFinish={handConfirmCloseEdit}
            content={
              "Are you sure you want to cancel? Unsaved changes will be lost."
            }
          />,
          document.body
        )}

      {isOpenPopup.confirmChange &&
        createPortal(
          <WarningPopup
            isOpen={isOpenPopup.confirmChange}
            onCancle={() => {
              setIsOpenPopup({ ...isOpenPopup, confirmChange: false });
            }}
            onFinish={handleConfirmEditCustomer}
            content={"Are you sure you want to save changes?"}
          />,
          document.body
        )}
    </>
  );
};

export default UpdateCustomerModal;
