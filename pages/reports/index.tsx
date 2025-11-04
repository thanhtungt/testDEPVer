import React, { useEffect, useState } from "react";
import moment from "moment";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { User } from "@/model";
import { useRouter } from "next/router";
import axios from "axios";
import ReactPaginate from "react-paginate";
import styles from "../../styles/detail.module.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Tables = () => {
  const router = useRouter();
  const [items, setItems] = useState<User[]>([]);
  const [month, setMonth] = useState(moment().format("YYYY-MM"));
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [selected, setSelected] = useState<{
    ID: null;
    FullName: null;
  } | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [pageSize, setPageSize] = useState(15);

  useEffect(() => {
    const pageSave = parseInt(localStorage.getItem("pageSize") || "15");
    setPageSize(pageSave);
  }, []);

  useEffect(() => {
    getListUser(month);
    GetListDrop();
  }, [page, month, selected, pageSize]);

  //Lists items
  const getListUser = async (month: string) => {
    const id = selected ? selected.ID : "";
    try {
      const response = await axios.get(
        `http://mbi.sapotacorp.vn/api/UserAPI/GetBAChuaBaoCaoData?BAID=${id}&month=${month ? moment(month).format("YYYY-MM-DD") : ""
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

  //=============================List BA====================================
  const GetListDrop = async () => {
    try {
      const response = await axios.get(
        `http://mbi.sapotacorp.vn/api/UserAPI/GetListBA`
      );
      const data = response.data;
      setUsers(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };
  // console.log(users);

  //================================Reset Index================================
  const handleResetData = async () => {
    try {
      await axios
        .get(
          `http://mbi.sapotacorp.vn/api/UserAPI/AddBAChuaBaoCao?startmonth=${month}`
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
  const handleDateChange = (e: any) => {
    setMonth(e.target.value);
    setPage(1);
  };

  // ============================Onchange :Name==============================
  const handleNameChange = (e: any) => {
    setPage(1);
    if (e === "all") {
      setSelected(null);
    } else {
      setSelected(e);
    }
  };
  // ============================Onchange :PageSize==============================
  const handlePageSizeChange = (e: any) => {
    setPageSize(e.target.value);
    localStorage.setItem("pageSize", e.target.value.toString());
  };
  //===============================Detail TotalMiss================================
  // const handleDetail = (BAID: number) => {
  //   router.push({
  //     pathname: `detailtotalmiss/${BAID}`,
  //     query: { date: month },
  //   });
  //   console.log(month);
  // };
  //==============================Detail Total=====================================
  // const handleDetailTotal = (BAID: number) => {
  //   router.push({
  //     pathname: `/detailtotal/${BAID}`,
  //     query: { date: month },
  //   });
  //   console.log(month);
  // };
  const handlePageChange = (selectedPage: any) => {
    const currentPage = selectedPage.selected + 1;
    if (currentPage === 0) {
      setPage(1);
    } else {
      setPage(currentPage);
    }
  };

  function classNames(...classes: String[]) {
    return classes.filter(Boolean).join(" ");
  }
  return (
    <div className="relative mx-3">
      <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-3 sm:flex flex-col">
        <div className=" pt-4 lg:px-0">
          <h2 className="text-1xl font-bold tracking-tight text-gray-900">
            BA MISS DAILY REPORT
          </h2>
        </div>
        <div className="mt-3 text-right">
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
          <input
            className="outline-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            type="month"
            id="month"
            value={month}
            onChange={handleDateChange}
          />
        </div>

        <div>
          <Listbox value={selected} onChange={handleNameChange}>
            {({ open }) => (
              <div className="relative mt-3">
                <Listbox.Button
                  className="relative cursor-default bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 p-2  text-left dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"

                >
                  <span className="flex items-center">
                    <span className=" block truncate">
                      {(selected && selected.FullName) || "Search for users"}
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

      <div className="relative overflow-x-auto ">
        <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400  ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-2 w-1">
                STT
              </th>
              <th scope="col" className="px-6 py-2  text-left ">
                Report Time
              </th>
              <th scope="col" className="px-6 py-2  text-left">
                Full Name
              </th>
              <th scope="col" className="px-6 py-2  text-right ">
                Total
              </th>
              <th scope="col" className="px-6 py-2  text-right ">
                Total Miss
              </th>
              <th scope="col" className="px-6 py-2   text-right">
                Report Rate
              </th>
            </tr>
          </thead>
          <tbody>
            {items
              ?.sort(
                (a, b) => parseFloat(a.TiLeBaoCao) - parseFloat(b.TiLeBaoCao)
              ) // Sort by TotalMiss in ascending order
              .map((p, index) => {
                const stt = (page - 1) * pageSize + index + 1;

                return (
                  <tr
                    onClick={() => {
                      router.push({
                        pathname: 'reports/detailReports',
                        query: { pid: p?.BAID }
                      })
                    }}
                    key={p.ID}
                    className="bg-white border-b cursor-pointer dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <th
                      scope="row"
                      className="px-6 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {stt}
                    </th>
                    <td className="px-6 py-2">
                      {moment(p.ThoiGianBaoCao).format("MM-YYYY")}
                    </td>
                    <td className="px-6 py-2">{p.FullName}</td>
                    <td className="px-6 py-2 text-right cursor-pointer hover:underline hover:underline-offset-2 hover:text-blue-600">
                      <a
                        className="p-2"
                        href={`/reports/detailtotal/${p.BAID}?date=${month}`}
                        target="_blank"
                      >
                        {p.Total}
                      </a>
                    </td>
                    <td className="px-6 py-2  text-right cursor-pointer hover:underline hover:underline-offset-2 hover:text-blue-600">
                      <a
                        className="p-2"
                        href={`/reports/detailtotalmiss/${p.BAID}?date=${month}`}
                        target="_blank"
                      >
                        {p.TotalMiss}
                      </a>
                    </td>
                    <td
                      className={`px-6 py-2 text-right ${parseFloat(p.TiLeBaoCao.replace(",", ".")) < 90
                        ? "text-red-500"
                        : ""
                        }`}
                    >
                      {parseFloat(p.TiLeBaoCao.replace(",", ".")).toFixed(2) +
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
              pageRangeDisplayed={2}
              marginPagesDisplayed={1}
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

export default Tables;
