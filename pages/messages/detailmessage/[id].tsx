import { Message } from "@/model";
import axios from "axios";
import moment from "moment";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import styles from "../../../styles/detail.module.css";
const ReportDetail = () => {
  const router = useRouter();
  const [selects, setSelects] = useState<Message[]>([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string>();
  const [totalPage, setTotalPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);
  const BAID = router.query["id"] as string;
  const date = router.query["date"] as string;
  const messageType = router.query.MessageType as string;

  useEffect(() => {
    const pageSave = parseInt(localStorage.getItem("pageSize") ?? "15");
    setPageSize(pageSave);
  }, []);

  useEffect(() => {
    if (type) GetListDrop();
  }, [BAID, page, pageSize, type]);

  useEffect(() => {
    const tranformType = messageType ? messageType.replaceAll("+", " ") : "";
    if (tranformType) setType(tranformType);
  }, [router.query.MessageType]);

  const GetListDrop = () => {
    const typemess = type === "All" ? "" : type;

    if (BAID && date) {
      axios
        .get(
          `http://mbi.sapotacorp.vn/api/SlackAPI/GetMessMissBA?BAID=${BAID}&date=${date}&MessageType=${typemess}&takeNum=${pageSize}&index=${page}`
        )
        .then((response) => {
          const data = response.data;
          setSelects(data.Data);
          setTotalPage(
            data.TotalItem % pageSize > 0
              ? Math.floor(data.TotalItem / pageSize) + 1
              : Math.floor(data.TotalItem / pageSize)
          );
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };
  // ============================Onchange :PageSize==============================
  const handlePageSizeChange = (e: any) => {
    setPageSize(e.target.value);
    // khi thay đổi thì giá trị sẽ được giữa nguyên
    localStorage.setItem("pageSize", e.target.value.toString());
  };

  const handleSearchTypeChange = (e: any) => {
    console.log(e.target.value);
    setType(e.target.value);
    setPage(1);
  };

  const handlePageChange = (selectedPage: any) => {
    const currentPage = selectedPage.selected + 1;
    if (currentPage === 0) {
      setPage(1);
    } else {
      setPage(currentPage);
    }
  };
  return (
    <div className="relative mx-3">
      <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-3 sm:flex flex-col ">
        <div className="pt-4 lg:px-0 col-span-3">
          <h1 className="text-1xl  font-bold tracking-tight text-gray-900">
            TOTAL MISS DETAIL
          </h1>
        </div>
        <div className="mt-3">
          <select
            value={type}
            onChange={handleSearchTypeChange}
            id="selects"
            className=" outline-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 "
          >
            <option value="All">Choose a type</option>
            <option value="First Send">First Send</option>
            <option value="Not First send">Not First Send</option>
          </select>
        </div>
      </div>
      <div className="relative overflow-x-auto">
        <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400 ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-2 w-1">
                STT
              </th>
              <th scope="col" className="px-6 py-2  text-left ">
                NAME
              </th>
              <th scope="col" className="px-6 py-2  text-left ">
                LAST RUN
              </th>
              <th scope="col" className="px-6 py-2  text-left ">
                MESSAGE TYPE
              </th>
            </tr>
          </thead>
          <tbody>
            {selects.length > 0 &&
              selects.map((p, index) => {
                const stt = (page - 1) * pageSize + index + 1;
                return (
                  <tr
                    key={p.Name}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <th
                      scope="row"
                      className="px-6 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      {stt}
                    </th>
                    <td className="px-6 py-2 text-left w-2">{p.Name}</td>
                    <td className="px-6 py-2 w-1">
                      {moment(p.LastRun).format("DD-MM-YYYY")}
                    </td>

                    <td className="px-6 py-2 text-left w-1">{p.MessageType}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      <div className="flex md:justify-between max-sm:justify-center items-center  m-auto text-sm mt-2 mb-2 lg:w-11/12 ">
        <div className=" hidden md:block justify-center space-x-12 ">
          <div className="flex ">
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

export default ReportDetail;
