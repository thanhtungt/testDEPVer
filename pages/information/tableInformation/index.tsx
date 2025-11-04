import { IBlog } from "@/types/backend";
import { useState } from "react";
import { toast } from "react-toastify";
import { mutate } from "swr";
import CreateModal from "./createModal";
import UpdateModal from "./updateModal";


interface IProps {
    blogs: IBlog[] | []
}

const InfoTable = (props: IProps) => {
    const { blogs } = props
    const [blog, setBlog] = useState<IBlog | null>(null);
    const [showModalCreate, setShowModalCreate] = useState<boolean>(false)
    const [showModalUpdate, setShowModalUpdate] = useState<boolean>(false)

    const handleDeleteModal = (id: number) => {
        if (confirm(`Do you want to delete this information (id = ${id})`)) {
            fetch(`https://biddingpost-001-site4.btempurl.com/api/ProjectAPI/DeleteProject?ID=${id}`, {
                method: `DELETE`,
                headers: {
                    'Accept': 'application/json, text/plain, */*',
                    'Content-Type': 'application/json'
                },
            }).then(res => res.json())
                .then(res => {
                    if (res) {
                        toast.success("Delete blog succeed !");
                        mutate("https://mbi.sapotacorp.vn/api/ProjectAPI/GetAllProjects")

                    }
                })
        }
    }

    return (
        <div>
            <div className="relative overflow-x-auto">
                <table className="sm:w-full md:w-11/12 m-auto text-sm  text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-2 w-1">
                                STT
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                SkillSets
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                Project
                            </th>

                            <th scope="col" className="px-6 py-2 text-left">
                                Description
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                TeamSize
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                Responsibilities
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                Futured
                            </th>
                            <th scope="col" className="px-6 py-2 text-left">
                                Valution
                            </th>
                            <th scope="col" className="px-6 py-2">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {blogs?.map(item => {


                            return (
                                <tr
                                    key={item.ID}
                                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                                >
                                    <th
                                        scope="row"
                                        className="px-6 py-2  font-medium text-gray-900 whitespace-nowrap dark:text-white"
                                    >
                                        {item.ID}
                                    </th>
                                    <td className="px-6 py-2">{item.Tag}</td>
                                    <td className="px-6 py-2 text-left">
                                        {item.Name}
                                    </td>

                                    <td className="px-6 py-2  text-left ">
                                        {item.Description}
                                    </td>
                                    <td className="px-6 py-2  text-left ">{item.TeamSize}</td>


                                    <td className="px-6 py-2  text-left">{item.Responsibilities}</td>
                                    <td className="px-6 py-2 text-left">
                                        {item.Futured}
                                    </td>
                                    <td className="px-6 py-2 text-left">
                                        {item.Valution}
                                    </td>

                                    <td
                                        className="px-6 py-2 flex justify-between"
                                    >
                                        <button type="button"
                                            className="focus:outline-none text-white bg-gray-800 hover:bg-gray-900 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2  dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800 mr-2"
                                            onClick={() => {
                                                setBlog(item)
                                                setShowModalUpdate(true)
                                            }}
                                        >

                                            Edit
                                        </button>
                                        <button type="button"
                                            className="focus:outline-none text-white bg-gray-800 hover:bg-gray-900 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2  dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800 "
                                            onClick={() => handleDeleteModal(item.ID)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                <CreateModal
                    showModalCreate={showModalCreate}
                    setShowModalCreate={setShowModalCreate}
                />
                <UpdateModal
                    showModalUpdate={showModalUpdate}
                    setShowModalUpdate={setShowModalUpdate}
                    blog={blog}
                    setBlog={setBlog}
                />
            </div>
        </div>
    )
}

export default InfoTable;