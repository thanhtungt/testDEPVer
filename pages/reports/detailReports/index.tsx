import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import ReactPaginate from "react-paginate";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import axios from "axios";
import { ClipLoader } from "react-spinners";

import styles from "../../../styles/detail.module.css";
import { DataOptionRows } from "@/database/database";

const DetailReports = () => {
  const router = useRouter();
  const [totalPage, setTotalPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const [selected, setSelected] = useState<any>();
  const [isLoading, setIsLoading] = useState(false)
  const [ListJob, setListJob] = useState<any>([]);
  const [idClient, setIdClient] = useState('');
  const [fullName, setFullName] = useState('');
  const handlePageChange = () => { };

  function classNames(...classes: String[]) {
    return classes.filter(Boolean).join(" ");
  }

  const getListJob = async () => {
    try {
      setIsLoading(true)
      const response = await axios.get(
        `https://mbi.sapotacorp.vn/api/ClientAPI/GetBAClient?userID=${router?.query?.pid}&index=1&pageSize=${pageSize}`
      );

      if (response?.status === 200) {
        setListJob(response.data.Data)
        setIsLoading(false)
        setTotalPage(
          response.data.Data.TotalItem % pageSize > 0
            ? Math.floor(response.data.Data.TotalItem / pageSize) + 1
            : Math.floor(response.data.Data.TotalItem / pageSize)
        );
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleUpdateClientID = async () => {
    try {
      const res = await axios.get(
        `https://mbi.sapotacorp.vn/api/ClientAPI/UpdateClientFullName?id=${idClient}&fullName=${fullName}`
      )
      if (res.status) {
        getListJob();
        setFullName('')
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getListJob()
  }, [router?.query?.pid, pageSize]);

  useEffect(() => {
    const pageSave = parseInt(localStorage.getItem("pageSize") || "15");
    setPageSize(pageSave);
  }, []);

  return (
    <div className="relative mx-3" >
      <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-6 sm:flex flex-col ">
        <div className=" pt-4 sm:px-6 lg:px-0 col-span-2" />
        <div className="outline-none mt-3 w-full h-9 p-2" />
        <div>
          <Listbox value={selected} >
            {({ open }) => (
              <div className="relative mt-3">
                <Listbox.Button
                  className="relative cursor-pointer bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 p-2  text-left dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  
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
                  </Listbox.Options>
                </Transition>
              </div>
            )}
          </Listbox>
        </div>
      </div>
      {isLoading && (
        <div className={'flex justify-center items-center h-[80vh] '}>
          <ClipLoader
            color="blue"
            loading={true}
            size={80}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      )}

      <div className={`relative overflow-x-auto ${isLoading ? 'hidden' : ''}`}>
        <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400  ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-2 w-1">
                STT
              </th>
              <th scope="col" className="px-6 py-2  text-left">
                client
              </th>
              <th scope="col" className="px-6 py-2  text-left">
                PROJECT NAME
              </th>
              <th scope="col" className="px-6 py-2  text-left">
                BA NAME
              </th>
            </tr>
          </thead>
          {ListJob.map((item: any, index: number) => (
            <tbody key={index}>
              <tr className="bg-white border-b cursor-pointer dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700">
                <th
                  scope="row"
                  className="px-6 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {index + 1}
                </th>
                <td className="px-6  w-[25%]" >
                  <div className={classNames(item?.FullName ? '' : 'hidden py-2')}>{item?.FullName}</div>
                  <div className={item?.FullName && 'hidden'}>
                    <div className="flex">
                      <input
                        className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                        type="text"
                        onChange={(e) => {
                          setFullName(e.target.value)
                          setIdClient(item?.ID)
                        }}

                      />
                      <button className="text-white px-9 ml-3 py-[6px] z-10 rounded font-bold bg-blue-500"
                        onClick={handleUpdateClientID}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-2">
                  {item?.ProjectName ? item?.ProjectName : '--'}
                </td>
                <td className="px-6 py-2">
                  {item?.BaName ? item?.BaName : '--'}
                </td>
              </tr>
            </tbody>
          ))}
        </table>
      </div>
      <div className={`flex justify-between items-center m-auto text-sm mt-6 mb-2 md:w-11/12 ${isLoading || ListJob.length < 15 ? 'hidden' : ''}`}>
        <div className="flex justify-center space-x-12">
          <div className="flex">
            <div className="flex justify-center items-center">
              <label htmlFor="rows-per-page-select">Rows per page</label>
            </div>
            <div className="ml-2 cursor-pointer">
              <select
                className="outline-none !cursor-pointer bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block h-9 pt-1 pb-1 pr-2 pl-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                onChange={(e) =>
                  setPageSize(Number(e.target.value))
                }
              >
                {DataOptionRows.map((item: any, index: number) => (
                  <option className="!cursor-pointer" key={index} value={item?.value}>{item?.value}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="max-sm:flex max-sm:justify-center max-sm:items-center sm:justify-center">
          <ReactPaginate
            className={styles.pagination}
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
  );
};

export default DetailReports;
