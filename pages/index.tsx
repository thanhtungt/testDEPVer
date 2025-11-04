import { Inter } from "next/font/google";
import paginationStyles from "../styles/detail.module.css";
import ReactPaginate from "react-paginate";
import React, { useEffect, useState } from "react";
import TableButton from "@/components/common/tableButton/TableButton";
import {
  deleteCustomerById,
  editCustomerById,
  getCustomers,
  getCustomersStatus,
} from "./api/customer/customerApi";
import { formatDate } from "@/libs/utils";
import { createPortal } from "react-dom";
import WarningPopup from "@/components/common/modal/WarningPopup";
import type { Customer, CustomerStatus } from "@/types/common";
import dynamic from "next/dynamic";
import * as XLSX from "xlsx";
import { DeleteIcon, EditIcon } from "@/components/icons";
import DropdownFilterButton from "@/components/common/tableButton/DropdownFilterButton";

const UpdateCustomerModal = dynamic(
  () => import("@/components/common/modal/UpdateCustomerModal"),
  { ssr: false }
);
const CreateCustomerModal = dynamic(
  () => import("@/components/common/modal/CreateCustomerModal"),
  { ssr: false }
);

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [items, setItems] = useState<Array<Customer>>([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [countItems, setCountItems] = useState<number>();
  const [pageSize, setPageSize] = useState(15);
  const [selectedItem, setSelectedItem] = useState<Customer>();
  const [isOpenModal, setIsOpenModal] = useState({
    delete: false,
    edit: false,
    add: false,
  });
  const [searchData, setSearchData] = useState<string>();
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [isFiltered, setIsFiltered] = useState(false);
  const [statusList, setStatusList] = useState<CustomerStatus[]>();
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [noteInputId, setNoteInputId] = useState<number>();
  const [noteInput, setNoteInput] = useState("");

  // ----------------FETCH DATA----------------
  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const response = await getCustomers(
        page,
        pageSize,
        "createdDate",
        "desc",
        "all"
      );
      const customers = response.data.data;
      setItems(customers);
      setCountItems(response.data.total);

      const initialCheckedState = customers.reduce(
        (acc: any, customer: any) => {
          acc[customer.id] = customer.isAccepted || false;
          return acc;
        },
        {} as { [key: string]: boolean }
      );

      setCheckedItems(initialCheckedState);
    } finally {
      setIsLoading(false);
    }
  };

  // -----------------------FETCH CUSTOMER STATUS-----------------------
  const fetchCustmerStatus = async () => {
    try {
      const response = await getCustomersStatus();
      setStatusList(response.data);
    } finally {
      console.log(statusList);
    }
  };

  const matchStatus = (id: string) => {
    const found = statusList?.find((status) => status?.id === parseInt(id));
    return found;
  };

  // ----------------DELETE DATA ACTIONS----------------
  const handleDeleteCustomer = async (id: string) => {
    setIsLoading(true);
    await deleteCustomerById(id).then(() => {
      fetchCustomers();
      setIsLoading(false);
    });
  };

  const handleConfirmDeleteCustomer = () => {
    handleDeleteCustomer(String(selectedItem?.id));
  };

  // ----------------ADD NEW DATA ACTIONS----------------
  const handleOpenCreateModal = () => {
    setIsOpenModal({ ...isOpenModal, add: true });
  };

  useEffect(() => {
    fetchCustmerStatus();
    fetchCustomers();
    setIsFiltered(false);
  }, [page, pageSize]);

  //------------------- HANDLE CUSTOMER ACCEPTANCE-------------------
  const handleCheckboxChange = async (data: Customer) => {
    try {
      setCheckedItems((prevState) => ({
        ...prevState,
        [String(data?.id)]: !prevState[String(data?.id)],
      }));

      const updatedStatus = !checkedItems[String(data?.id)];
      await editCustomerById(String(data?.id), {
        ...data,
        isAccepted: updatedStatus,
      });

      console.log(`Customer ${String(data?.id)} updated to ${updatedStatus}`);
    } catch (error) {
      console.error("Failed to update customer:", error);
    } finally {
      await fetchCustomers();
    }
  };

  //---------------------- PAGINATION----------------------
  const handlePaginationLoad = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 250);
  };

  const handlePageChange = (selectedPage: any) => {
    setPage(selectedPage.selected + 1);
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPageSize = parseInt(e.target.value);
    setPageSize(newPageSize);
    setPage(1);
  };

  const calculateTotalPages = (totalItems: number, pageSize: number) => {
    return Math.ceil(totalItems / pageSize);
  };

  useEffect(() => {
    if (countItems && countItems > 0 && pageSize > 0) {
      setTotalPage(calculateTotalPages(countItems, pageSize));
    }
  }, [countItems, pageSize]);

  // ----------------EXPORT DATA----------------
  const exportExcel = async () => {
    try {
      // FETCH ALL
      const res = await getCustomers(page, countItems, "createdDate", "desc");
      let data = isFiltered ? items : res.data.data;

      // DATA
      const worksheetData = data.map((customer: Customer, index: any) => ({
        STT: index + 1,
        "Created Date": formatDate(String(customer.createdDate)),
        "Accepted Date": customer.acceptedDate
          ? formatDate(String(customer.acceptedDate))
          : "Not yet",
        Note: customer.note ?? "",
        "Extra Note": customer.extraNote ?? "",
        "Customer Name": customer.fullName ?? "",
        Company: customer.company ?? "",
        Address: customer.address ?? "",
        Title: customer.title ?? "",
        Message: customer.message ?? "",
        LinkedIn: customer.linkedIn ?? "",
      }));

      // CREATE WORKSHEET AND WORDBOOK
      const worksheet = XLSX.utils.json_to_sheet(worksheetData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");

      // EXPORT
      XLSX.writeFile(workbook, "customer_information.xlsx");
    } catch (error) {
      console.error("Error exporting Excel:", error);
    }
  };

  // ----------------SEARCH DATA----------------
  const handleSearch = async () => {
    if (!searchData?.trim()) {
      setIsFiltered(false);
      return fetchCustomers();
    }

    try {
      setIsLoading(true);
      if (!searchData?.trim()) {
        await fetchCustomers();
      } else {
        const res = await getCustomers(page, countItems, "createdDate", "desc");
        const data = res.data.data;
        const filteredData = data.filter(
          (item: Customer) =>
            item?.fullName?.toLowerCase().includes(searchData.toLowerCase()) ||
            item?.company?.toLowerCase().includes(searchData.toLowerCase())
        );
        setItems(filteredData);
        setCountItems(res.data.total);
        setTotalPage(calculateTotalPages(filteredData, pageSize));
      }
    } finally {
      setIsFiltered(true);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  // ------------------------------HANDLE FILTER------------------------------
  const handleFilterSelect = async (selectedOption: string) => {
    try {
      setIsLoading(true);
      const res = await getCustomers(
        page,
        pageSize,
        "createdDate",
        "desc",
        selectedOption
      );
      setItems(res.data.data);
      setCountItems(res.data.total);
      setTotalPage(calculateTotalPages(res.data.data, pageSize));
    } catch (error) {
      console.error("Failed to fetch filtered data:", error);
    } finally {
      setIsLoading(false);
      setIsFiltered(true);
    }
  };

  // ------------------------------HANDLE TABLE CONTENT------------------------------
  const toggleText = (itemId: any) => {
    setExpandedItemId((prevId) => (prevId === itemId ? null : itemId));
  };

  const statusMapping = {
    meeting_confirmed: {
      text: "Đã chốt cuộc họp",
      color: "bg-green-500",
    },
    no_demand: {
      text: "Không có nhu cầu, 3 tháng sau contact tiếp",
      color: "bg-gray-500",
    },
    first_message: {
      text: "Tin nhắn đầu, offer sau 1 ngày",
      color: "bg-yellow-300",
    },
    offer_sent: {
      text: "Đã gửi offer, follow 3 ngày",
      color: "bg-blue-500",
    },
    offer_no_response: {
      text: "Không phản hồi, follow up sau 10 ngày",
      color: "bg-red-500",
    },
    default: { text: "Unknown", color: "" },
  };

  // direct edit note input
  const handleFocusInput = (customer: Customer) => {
    setSelectedItem(customer)
    setNoteInput(String(customer?.extraNote || ""));
    setNoteInputId(Number(customer?.id))
  }

  const handleInputChange = (e: any) => {
    setNoteInput(e.target.value);
  };

  const handleInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>, customer: Customer) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEditedNote(customer);
    }
  };

  const saveEditedNote = async (customer: Customer) => {
    try {
      const updatedCustomer = { ...customer, extraNote: noteInput };
      await editCustomerById(String(customer.id), updatedCustomer);
    } catch (error) {
      console.error("Error during update:", error);
    } finally {
      await fetchCustomers()
      setNoteInputId(0)
      setNoteInput('')
    }
  };

  return (
    <>
      <div className="relative mx-3">
        <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-3 sm:flex flex-col">
          <div className="pt-4  lg:px-0">
            {/* <h2 className="text-1xl font-bold tracking-tight text-gray-900">
              HOMEPAGE
            </h2> */}
          </div>
        </div>

        <div className="relative mb-[10px]">
          <div className="md:w-11/12 m-auto text-sm gap-2 mb-3 flex flex-row justify-between align-bottom">
            <div>
              <button
                type="button"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                onClick={handleOpenCreateModal}
              >
                Add
              </button>

              <button
                type="button"
                className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 dark:bg-green-600 dark:hover:bg-green-700 focus:outline-none dark:focus:ring-green-800"
                onClick={exportExcel}
              >
                Export
              </button>
            </div>

            <div className="flex flex-row">
              <form className="flex items-center max-w-sm mx-auto min-w-[500px]">
                <label htmlFor="simple-search" className="sr-only">
                  Search
                </label>
                <div className="relative w-full">
                  <input
                    type="text"
                    id="simple-search"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-3 p-2.5  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Search customer name..."
                    value={searchData}
                    onChange={(e) => setSearchData(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e)}
                  />
                </div>
                <button
                  type="button"
                  className="p-2.5 ms-2 text-sm font-medium text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                  onClick={handleSearch}
                >
                  <svg
                    className="w-4 h-4"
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
                      d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                    />
                  </svg>
                  <span className="sr-only">Search</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="relative overflow-x-auto">
          <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400 min-h-[250px]">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-4 py-2 w-1">
                  No.
                </th>
                <th scope="col" className="px-4 py-2 text-left w-[120px]">
                  Create Date
                </th>
                <th scope="col" className="px-4 py-2 text-left">
                  Name
                </th>
                <th scope="col" className="px-4 py-2 text-left">
                  Acceptance
                </th>
                <th scope="col" className="px-4 py-2 text-left w-[130px]">
                  Accepted Date
                </th>
                <th scope="col" className="px-4 py-2  text-left">
                  Status
                </th>
                <th scope="col" className="px-4 py-2  text-left">
                  Company
                </th>
                <th scope="col" className="px-4 py-2  text-left">
                  Address
                </th>
                <th scope="col" className="px-4 py-2 text-left w-[200px]">
                  Note
                </th>
                <th scope="col" className="px-4 py-2 text-left">
                  <DropdownFilterButton
                    label="MESSAGE"
                    arrayOptions={["have-message", "no-message"]}
                    onSelect={handleFilterSelect}
                  />
                </th>
                <th scope="col" className="px-4 py-2 text-left ">
                  linkedIn
                </th>
                <th scope="col" className="px-4 py-2 text-left ">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {!isLoading ? (
                items?.map((item, index) => {
                  const stt = (page - 1) * pageSize + index + 1;
                  const characterLimit = 100;
                  const isLongMessage =
                    item?.message && item.message.length > characterLimit;

                  return (
                    <tr
                      key={item?.id}
                      className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <td
                        scope="row"
                        className="px-4 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                      >
                        {stt}
                      </td>
                      <td className="px-4 py-2 text-left">
                        {formatDate(String(item?.createdDate))}
                      </td>
                      <td className="px-4 py-2 text-left">{item?.fullName}</td>
                      <td className="px-4 py-2 text-left">
                        <div className="flex items-center h-5">
                          <input
                            id="acceptedDate"
                            type="checkbox"
                            checked={checkedItems[String(item?.id)] || false}
                            onChange={() => {
                              setSelectedItem(item);
                              handleCheckboxChange(item);
                            }}
                            className="w-5 h-5 m-auto text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-2 text-left">
                        {item?.acceptedDate
                          ? formatDate(String(item?.acceptedDate))
                          : "Not yet"}
                      </td>
                      <td className="px-4 py-2 text-left">
                        <div className="flex flex-nowrap gap-[5px]">
                          <span
                            className={`block w-[20px] h-[20px] rounded-full border-2 border-[#1F2937] ${statusMapping[
                              matchStatus(String(item?.id))
                                ?.meetingStatus as keyof typeof statusMapping
                            ]?.color || statusMapping.default.color
                              }`}
                          ></span>
                          <span className="italic text-[14px] whitespace-nowrap">
                            {statusMapping[
                              matchStatus(String(item?.id))
                                ?.meetingStatus as keyof typeof statusMapping
                            ]?.text || statusMapping.default.text}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-2 text-left">{item?.company}</td>
                      <td className="px-4 py-2 text-left">{item?.address}</td>
                      <td className="px-4 py-2 text-left">
                        {noteInputId === item.id ? (
                          <input
                            type="text"
                            value={noteInput || ""}
                            onChange={handleInputChange}
                            onKeyDown={(e) => handleInputKeyPress(e, selectedItem as Customer)}
                            className="w-full rounded"
                            placeholder="Enter your note..."
                          />
                        ) : (
                          <span
                            onClick={() => handleFocusInput(item)}
                            className="block w-full cursor-pointer"
                          >
                            {item.extraNote || <i className="font-semibold">Click to edit</i>}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2 text-left">
                        <p
                          className={
                            item?.id === expandedItemId ? "" : "line-clamp-2"
                          }
                        >
                          {item?.message}
                        </p>
                        {isLongMessage && (
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              toggleText(item.id);
                            }}
                            className="text-blue-500 hover:underline"
                          >
                            {item?.id === expandedItemId
                              ? "Show less"
                              : "Click more"}
                          </a>
                        )}
                      </td>
                      <td className="px-4 py-2 text-left">
                        <a
                          className="text-sky-800 font-semibold"
                          href={item?.linkedIn}
                          target="_blank"
                        >
                          Link
                        </a>
                      </td>
                      <td className="px-4 py-2 text-left table-cell">
                        <div className="flex gap-[10px]">
                          <TableButton
                            customeText={<EditIcon />}
                            color="#EC9922"
                            onClick={() => {
                              setSelectedItem(item);
                              setIsOpenModal({ ...isOpenModal, edit: true });
                            }}
                          />
                          <TableButton
                            customeText={<DeleteIcon />}
                            color="#C3312E"
                            onClick={() => {
                              setSelectedItem(item);
                              setIsOpenModal({ ...isOpenModal, delete: true });
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td>Loading...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center  m-auto text-sm mt-2 mb-2 md:w-11/12 ">
          <div className=" flex justify-center space-x-12 ">
            <div className="flex">
              <div className="flex justify-center items-center ">
                <label htmlFor="rows-per-page-select">Rows per page</label>
              </div>
              <div className="ml-2">
                <select
                  className="outline-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block   h-9 pt-1 pb-1 pr-2 pl-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  onChange={handlePageSizeChange}
                  value={pageSize}
                >
                  <option value={15}>15</option>
                  <option value={20}>20</option>
                  <option value={25}>25</option>
                  <option value={30}>30</option>
                </select>
              </div>
            </div>
          </div>
          <div className="max-sm:flex max-sm:justify-center max-sm:items-center sm:justify-">
            <div className={paginationStyles.pagination}>
              <ReactPaginate
                breakLabel="..."
                nextLabel=">"
                onPageChange={handlePageChange}
                pageRangeDisplayed={2}
                marginPagesDisplayed={1}
                pageCount={totalPage}
                previousLabel="<"
                renderOnZeroPageCount={null}
                activeClassName={paginationStyles.active}
                previousClassName={paginationStyles.previous}
                nextClassName={paginationStyles.next}
                disabledLinkClassName={paginationStyles.disabled}
                onClick={handlePaginationLoad}
              />
            </div>
          </div>
        </div>
      </div>

      {isOpenModal.delete &&
        createPortal(
          <WarningPopup
            isOpen={isOpenModal.delete}
            onCancle={() => {
              setIsOpenModal({ ...isOpenModal, delete: false });
            }}
            onFinish={handleConfirmDeleteCustomer}
            content={`Are you sure you want to delete customer ${selectedItem?.fullName}?`}
          />,
          document.body
        )}

      {isOpenModal.edit &&
        createPortal(
          <UpdateCustomerModal
            data={selectedItem}
            acceptanceStatus={selectedItem?.isAccepted ?? false}
            isOpen={isOpenModal.edit}
            onCancle={() => {
              setIsOpenModal({ ...isOpenModal, edit: false });
            }}
            onFinish={fetchCustomers}
          />,
          document.body
        )}

      {isOpenModal.add &&
        createPortal(
          <CreateCustomerModal
            data={items?.[0]}
            isOpen={isOpenModal.add}
            onCancle={() => {
              setIsOpenModal({ ...isOpenModal, add: false });
            }}
            onFinish={fetchCustomers}
          />,
          document.body
        )}
    </>
  );
}
