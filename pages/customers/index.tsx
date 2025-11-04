import React, { useEffect, useState } from "react";
import moment from "moment";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { Customers } from "@/model";
import axios from "axios";
import ReactPaginate from "react-paginate";
import styles from "../../styles/detail.module.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Customer = () => {
  const [items, setItems] = useState<Customers[]>([]);
  const [month, setMonth] = useState(
    parseInt(moment().format("MM")) >= 1 && parseInt(moment().format("MM")) <= 4
      ? `${moment().format("YYYY")}-04`
      : parseInt(moment().format("MM")) > 4 &&
        parseInt(moment().format("MM")) <= 7
        ? `${moment().format("YYYY")}-07`
        : parseInt(moment().format("MM")) > 7 &&
          parseInt(moment().format("MM")) <= 10
          ? `${moment().format("YYYY")}-10`
          : `${parseInt(moment().format("YYYY")) + 1}-01`
  );
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [selected, setSelected] = useState<{
    ID: null;
    FullName: null;
  } | null>(null);
  const [users, setUsers] = useState<Customers[]>([]);
  const [pageSize, setPageSize] = useState(15);
  useEffect(() => {
    const pageSave = parseInt(localStorage.getItem("pageSize") ?? "15");
  }, []);

  useEffect(() => {
    getListUser(month);
    GetListDrop();
  }, [page, month, selected, pageSize]);

  //============================Lists items===============================
  const getListUser = async (month: string) => {
    const id = selected ? selected.ID : "";
    try {
      const response = await axios.get(
        `http://mbi.sapotacorp.vn/api/UserAPI/GetTiLeGiuKhach?BAID=${id}&month=${month ? moment(month).format("YYYY-MM") : ""
        }&takeNum=${pageSize}&index=${page}`
      );
      const data = response.data;
      setItems(data.Data);
      setTotalPage(
        data.TotalItem % pageSize > 0
          ? Math.floor(data.TotalItem / pageSize) + 1
          : Math.floor(data.TotalItem / pageSize)
      );
    } catch (error) {
      console.error("Error:", error);
    }
  };
  //===============================List BA=================================

  const GetListDrop = async () => {
    try {
      const response = await axios.get(
        "http://mbi.sapotacorp.vn/api/UserAPI/GetListBA"
      );
      const data = response.data;
      setUsers(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  //================================Reset Index================================
  const handleResetData = async () => {
    try {
      await axios
        .get(
          `http://mbi.sapotacorp.vn/api/UserAPI/AddTiLeGiuChanKhach?month=${month}`
        )
        .then(function (res) {
          console.log(res);
          getListUser(month);
          toast.success("Reset Index Success !", {
            autoClose: 1000,
          });
        })
        .catch(function (error) {
          console.log(error);
        });
    } catch (error) {
      console.error("Error:", error);
    }
  };
  // ============================Onchange :Date==============================
  const handleSearchDateChange = (e: any) => {
    setMonth(e.target.value);
    setPage(1);
  };

  // ============================Onchange :Name==============================
  const handleNameChange = (e: any) => {
    setPage(1);
    if (e === "all") {
      setSelected(null);
    }
    setSelected(e);
  };
  // ============================Onchange :PageSize==============================
  const handlePageSizeChange = (e: any) => {
    setPageSize(e.target.value);
    localStorage.setItem("pageSize", e.target.value.toString());
  };
  const handlePageChange = (selectedPage: any) => {
    const currentPage = selectedPage.selected + 1;
    if (currentPage === 0) {
      setPage(1);
    } else {
      setPage(currentPage);
    }
  }
  function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }
  const years = new Date().getFullYear();
  return (
    <div className="relative mx-3">
      <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-3 sm:flex flex-col ">
        <div className=" pt-4  lg:px-0">
          <h2 className="text-1xl font-bold tracking-tight text-gray-900">
            CUSTOMER RETENTION RATE
          </h2>
        </div>
        <div className="mt-3 text-right  ">
          <button
            onClick={handleResetData}
            type="button"
            className="focus:outline-none text-white bg-gray-800 hover:bg-gray-900 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2  dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
          >
            Reset Index
          </button>
          <div className="text-left">
            <ToastContainer />
          </div>
        </div>

        <div className="mt-3">
          <select
            defaultValue={
              parseInt(moment().format("MM")) >= 1 &&
                parseInt(moment().format("MM")) <= 4
                ? `${years}-04`
                : parseInt(moment().format("MM")) > 4 &&
                  parseInt(moment().format("MM")) <= 7
                  ? `${years}-07`
                  : parseInt(moment().format("MM")) > 7 &&
                    parseInt(moment().format("MM")) <= 10
                    ? `${years}-010`
                    : `${years + 1}-01`
            }
            onChange={handleSearchDateChange}
            id="selects"
            className=" outline-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 "
          >
            <option value="All">Select by quarter</option>
            <option value={`${years - 1}-04`}>{`${years - 1}-04`}</option>
            <option value={`${years - 1}-07`}>{`${years - 1}-07`}</option>
            <option value={`${years - 1}-10`}>{`${years - 1}-10`}</option>
            <option value={`${years}-01`}>{`${years}-01`}</option>
            <option value={`${years}-04`}>{`${years}-04`}</option>
            <option value={`${years}-07`}>{`${years}-07`}</option>
            <option value={`${years}-10`}>{`${years}-10`}</option>
            <option value={`${years + 1}-01`}>{`${years + 1}-01`}</option>
          </select>
        </div>

        <div>
          <Listbox value={selected} onChange={handleNameChange}>
            {({ open }) => (
              <div className="relative mt-3">
                <Listbox.Button
                  className="relative cursor-default bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 p-2  text-left dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                >
                  <span className="flex items-center">
                    <span className="block truncate">
                      {(selected?.FullName) || "Search for users"}
                    </span>
                  </span>
                  <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2">
                    <ChevronUpDownIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </span>
                </Listbox.Button>

                <Transition
                  show={open}
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                    <Listbox.Option
                      key="all"
                      className={({ active }) =>
                        classNames(
                          active ? "bg-indigo-600 text-white" : "text-gray-900",
                          "relative cursor-default select-none py-2 pl-3 pr-9"
                        )
                      }
                      value="all"
                    >
                      {({ selected, active }) => (
                        <>
                          <div className="flex items-center">
                            <span
                              className={classNames(
                                selected ? "font-semibold" : "font-normal",
                                "ml-3 block truncate"
                              )}
                            >
                              All
                            </span>
                          </div>

                          {selected ? (
                            <span
                              className={classNames(
                                active ? "text-white" : "text-indigo-600",
                                "absolute inset-y-0 right-0 flex items-center pr-4"
                              )}
                            >
                              <CheckIcon
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </span>
                          ) : null}
                        </>
                      )}
                    </Listbox.Option>
                    {users?.map((person) => (
                      <Listbox.Option
                        key={person.ID}
                        className={({ active }) =>
                          classNames(
                            active
                              ? "bg-indigo-600 text-white"
                              : "text-gray-900",
                            "relative cursor-default select-none py-2 pl-3 pr-9"
                          )
                        }
                        value={person}
                      >
                        {({ selected, active }) => (
                          <>
                            <div className="flex items-center">
                              <span
                                className={classNames(
                                  selected ? "font-semibold" : "font-normal",
                                  "ml-3 block truncate"
                                )}
                              >
                                {person.FullName}
                              </span>
                            </div>

                            {selected ? (
                              <span
                                className={classNames(
                                  active ? "text-white" : "text-indigo-600",
                                  "absolute inset-y-0 right-0 flex items-center pr-4"
                                )}
                              >
                                <CheckIcon
                                  className="h-5 w-5"
                                  aria-hidden="true"
                                />
                              </span>
                            ) : null}
                          </>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            )}
          </Listbox>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400  ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-2 w-1">
                STT
              </th>
              <th scope="col" className="px-6 py-2 text-left">
                QuaterNo
              </th>
              <th scope="col" className="px-6 py-2 ">
                BAName
              </th>
              <th scope="col" className="px-6 py-2 text-left">
                KhachHangQuyTruoc
              </th>
              <th scope="col" className="px-6 py-2 text-left ">
                KhachHangQuyNay
              </th>
              <th scope="col" className="px-6 py-2 text-left ">
                KhachQuayLai
              </th>
              <th scope="col" className="px-6 py-2 text-left ">
                KhachHangBiMat
              </th>
              <th scope="col" className="px-6 py-2 text-left">
                KhachHangMoi
              </th>
              <th scope="col" className="px-6 py-2  ">
                TiLeGiuKhach
              </th>
            </tr>
          </thead>
          <tbody>
            {items
              ?.toSorted(
                (a, b) =>
                  parseFloat(a.TiLeGiuKhach) - parseFloat(b.TiLeGiuKhach)
              )
              .map((p, index) => {
                const stt = (page - 1) * pageSize + index + 1;

                return (
                  <tr
                    key={p.ID}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <th
                      scope="row"
                      className="px-6 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {stt}
                    </th>
                    <td className="px-6 py-2 text-right">
                      {moment(p.QuaterNo).format("MM-YYYY")}
                    </td>
                    <td className="px-6 py-2">{p.BAName}</td>
                    <td className="px-6 py-2 text-left">
                      {p.KhachHangQuyTruoc}
                    </td>
                    <td className="px-6 py-2  text-left ">
                      {p.KhachHangQuyNay}
                    </td>
                    <td className="px-6 py-2  text-left ">{p.KhachQuayLai}</td>
                    <td className="px-6 py-2  text-left ">
                      {p.KhachHangBiMat}
                    </td>
                    <td className="px-6 py-2  text-left ">{p.KhachHangMoi}</td>

                    <td
                      className={`px-6 py-2 text-right ${parseFloat(p.TiLeGiuKhach.replace(",", ".")) < 90
                        ? "text-red-500"
                        : ""
                        }`}
                    >
                      {parseFloat(p.TiLeGiuKhach.replace(",", ".")).toFixed(2) +
                        "%"}
                    </td>
                  </tr>
                );
              })}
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
                // value={rowsPerPage}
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
          <div className={styles.pagination}>
            <ReactPaginate
              breakLabel="..."
              nextLabel=">"
              onPageChange={handlePageChange}
              marginPagesDisplayed={1}
              pageRangeDisplayed={2}
              pageCount={totalPage}
              previousLabel="<"
              renderOnZeroPageCount={null}
              activeClassName={styles.active}
              previousClassName={styles.previous}
              nextClassName={styles.next}
              disabledLinkClassName={styles.disabled}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customer;
