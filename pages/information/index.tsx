import React, { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateModal from "./tableInformation/createModal";
import InfoTable from "./tableInformation";
import ReactPaginate from "react-paginate";
import styles from "../../styles/detail.module.css";
import axios from "axios";
import { IBlog } from "@/types/backend";
import "@/styles/Home.module.css"




const Information = () => {
    const [items, setItems] = useState<IBlog[]>([]);
    const [pageSize, setPageSize] = useState(15);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);

    const [name, setName] = useState("");


    const [showModalCreate, setShowModalCreate] = useState<boolean>(false)


    useEffect(() => {
        const pageSave = parseInt(localStorage.getItem("pageSize") ?? "15");
        setPageSize(pageSave);
    }, []);

    useEffect(() => {
        getListUser();
    }, [page, pageSize]);


    const handleSearch = async () => {
        try {
            const response = await axios.get(`https://biddingpost-001-site4.btempurl.com/api/ProjectAPI/GetProjectsByName?name=${name}`);
            console.log(response.data.Projects)
            const data = response.data.Projects
            setItems(data);
            setTotalPage(data.length)
        } catch (error) {
            console.error('Error searching:', error);
        }
    };

    const getListUser = async () => {
        try {
            const response = await axios.get(
                `https://biddingpost-001-site4.btempurl.com/api/ProjectAPI/GetProjectsByTakeIndex?&take=${pageSize}&index=${page}`
            );
            console.log(response.data)
            const data = response.data.Projects;
            setItems(data);
            setTotalPage(
                response.data.TotalProjects % pageSize > 0
                    ? Math.floor(response.data.TotalProjects / pageSize) + 1
                    : Math.floor(response.data.TotalProjects / pageSize)
            );
        } catch (error) {
            console.error("Error:", error);
        }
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
    };

    return (
        <div className="relative mx-3">
            <div className="md:w-11/12 md:grid grid-cols-3 m-auto text-sm gap-2 mb-3 sm:flex flex-col">
                <div className=" pt-4  lg:px-0">
                    <h2 className="text-1xl font-bold tracking-tight text-gray-900">
                        INFORMATION
                    </h2>
                </div>
                <div className="mt-3 text-right">
                    <button
                        type="button"
                        className="focus:outline-none text-white bg-gray-800 hover:bg-gray-900 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2  dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800 mr-2"
                        onClick={() => setShowModalCreate(true)}
                    >
                        Add new
                    </button>

                    <CreateModal
                        showModalCreate={showModalCreate}
                        setShowModalCreate={setShowModalCreate}
                    />
                    <div className="text-left">
                        <ToastContainer />
                    </div>
                </div>

                <div>
                    <div>
                        <div
                            style={{ position: "relative" }}
                            className="mt-3 relative cursor-default bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 p-2  text-left dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                            <input
                                style={{ position: "absolute", left: '0', height: '100%', top: '0', border: 'none', width: '90%' }}
                                className="focus:outline-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 w-100"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            <button
                                style={{ position: 'absolute', right: '0', top: '0' }}
                                type="button"
                                className="focus:outline-none text-white   font-medium rounded-lg text-sm px-3 py-2"
                                onClick={handleSearch}
                            >
                                <svg
                                    className="h-5 w-5 text-gray-400"
                                    id="tnb-google-search-icon" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.8153 10.3439C12.6061 9.2673 13.0732 7.9382 13.0732 6.5C13.0732 2.91015 10.163 0 6.57318 0C2.98333 0 0.0731812 2.91015 0.0731812 6.5C0.0731812 10.0899 2.98333 13 6.57318 13C8.01176 13 9.3412 12.5327 10.4179 11.7415L10.4171 11.7422C10.4466 11.7822 10.4794 11.8204 10.5156 11.8566L14.3661 15.7071C14.7566 16.0976 15.3898 16.0976 15.7803 15.7071C16.1708 15.3166 16.1708 14.6834 15.7803 14.2929L11.9298 10.4424C11.8936 10.4062 11.8553 10.3734 11.8153 10.3439ZM12.0732 6.5C12.0732 9.53757 9.61075 12 6.57318 12C3.53561 12 1.07318 9.53757 1.07318 6.5C1.07318 3.46243 3.53561 1 6.57318 1C9.61075 1 12.0732 3.46243 12.0732 6.5Z" fill="black"></path>
                                </svg>
                            </button>

                        </div>
                    </div>
                </div>
            </div>
            <InfoTable blogs={items} />
            <div className="flex justify-between items-center  m-auto text-sm mt-2 mb-2 md:w-11/12">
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

export default Information;
