import axios from "axios";
import { useState } from "react";


const GenCV = () => {

    const [dataCV, setDataCV] = useState({
        company: '',
        name: '',
        experience: '',
        skillFE: '',
        skillBE: ''
    });
    const [dataCV2, setDataCV2] = useState({
        company: '',
        name: '',
        experience: '',
        skillFE: '',
        skillBE: ''
    });
    const [dataCV3, setDataCV3] = useState({
        company: '',
        name: '',
        experience: '',
        skillFE: '',
        skillBE: ''
    });
    const [dataCV4, setDataCV4] = useState({
        company: '',
        name: '',
        experience: '',
        skillFE: '',
        skillBE: ''
    });

    const handleChangeDataCV = (e: any) => {
        const { name, value } = e.target;
        setDataCV(prevState => ({
            ...prevState,
            [name]: value
        }));
        if (dataCV2.company === '') {
            setDataCV2(prevState => ({
                ...prevState,
                company: prevState.company !== '' ? prevState.company : value
            }));
        }

        if (dataCV3.company === '') {
            setDataCV3(prevState => ({
                ...prevState,
                company: prevState.company !== '' ? prevState.company : value
            }));
        }

        if (dataCV4.company === '') {
            setDataCV4(prevState => ({
                ...prevState,
                company: prevState.company !== '' ? prevState.company : value
            }));
        }
    };
    const handleChangeDataCV2 = (e: any) => {
        const { name, value } = e.target;
        setDataCV2(prevState => ({
            ...prevState,
            [name]: value
        }))
    };
    const handleChangeDataCV3 = (e: any) => {
        const { name, value } = e.target;
        setDataCV3(prevState => ({
            ...prevState,
            [name]: value
        }))
    };
    const handleChangeDataCV4 = (e: any) => {
        const { name, value } = e.target;
        setDataCV4(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    const getListCV = async () => {

        try {
            const response = await axios.post(
                'https://biddingpost-001-site4.btempurl.com/api/AutomaticCVAPI/ListCVs',
                {
                    "Users": [
                        dataCV,
                        dataCV2,
                        dataCV3,
                        dataCV4
                    ]
                }
            );

        } catch (error) {
            console.log("Error:", error)
        }
    }



    return (

        <div className="relative mx-3">
            <div className="md:w-11/12 md:grid grid-cols-4 m-auto text-sm gap-2 mb-3 sm:flex flex-col">
                <div className=" pt-4 sm:px-6 lg:px-0 col-span-2 ">
                    <h2 className="text-1xl font-bold tracking-tight text-gray-900">
                        GEN CV
                    </h2>
                </div>
            </div>
            <div className="mb-3 flex justify-center mx-auto">
                <div className="justify-center sm:flex-row flex-col w-full">
                    <div className="flex p-4 justify-center">
                        <div className="flex mr-2">
                            <label htmlFor="company" className="mr-2">Company:</label>
                            <input
                                id="company"
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="Enter company name"
                                name="company"
                                value={dataCV.company}
                                onChange={handleChangeDataCV}
                            />
                        </div>
                    </div>
                </div>
                <div className="justify-center sm:flex-row flex-col">
                    <div className="flex p-4 w-full">


                    </div>
                </div>

            </div>
            <div className="mb-3 flex justify-center mx-auto">
                <div className="justify-center sm:flex-row flex-col">
                    <div className="flex p-4 w-full">

                        <div className="flex mr-2">
                            <label className="mr-2">Name:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="name"
                                value={dataCV.name}
                                onChange={handleChangeDataCV}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Experience:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="experience"
                                value={dataCV.experience}
                                onChange={handleChangeDataCV}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill FE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillFE"
                                value={dataCV.skillFE}
                                onChange={handleChangeDataCV}
                            >
                                <option value="None">None</option>
                                <option value="NextJS">NextJS</option>
                                <option value="ReactJS">React.js</option>
                                <option value="Angular">Angular.js</option>
                                <option value="VueJS">Vue.js</option>
                                <option value="ReactNative">React Native</option>

                            </select>
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill BE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillBE"
                                value={dataCV.skillBE}
                                onChange={handleChangeDataCV}
                            >
                                <option value="None">None</option>
                                <option value="PHP">PHP</option>
                                <option value="Java">Java</option>
                                <option value="C#">C#</option>
                                <option value="Javascript">Javascript</option>
                                <option value="Python">Python</option>
                                <option value="Lavarel">Lavarel</option>
                            </select>
                        </div>
                    </div>
                </div>


            </div>
            <div className="mb-3 flex justify-center mx-auto">
                <div className="justify-center sm:flex-row flex-col">
                    <div className="flex p-4 w-full">

                        <div className="flex mr-2">
                            <label className="mr-2">Name:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="name"
                                value={dataCV2.name}
                                onChange={handleChangeDataCV2}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Experience:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="experience"
                                value={dataCV2.experience}
                                onChange={handleChangeDataCV2}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill FE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillFE"
                                value={dataCV2.skillFE}
                                onChange={handleChangeDataCV2}
                            >
                                <option value="None">None</option>
                                <option value="NextJS">NextJS</option>
                                <option value="ReactJS">React.js</option>
                                <option value="Angular">Angular.js</option>
                                <option value="VueJS">Vue.js</option>
                                <option value="ReactNative">React Native</option>

                            </select>
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill BE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillBE"
                                value={dataCV2.skillBE}
                                onChange={handleChangeDataCV2}
                            >
                                <option value="None">None</option>
                                <option value="PHP">PHP</option>
                                <option value="Java">Java</option>
                                <option value="C#">C#</option>
                                <option value="Javascript">Javascript</option>
                                <option value="Python">Python</option>
                                <option value="Lavarel">Lavarel</option>
                            </select>
                        </div>
                    </div>
                </div>


            </div>
            <div className="mb-3 flex justify-center mx-auto">
                <div className="justify-center sm:flex-row flex-col">
                    <div className="flex p-4 w-full">

                        <div className="flex mr-2">
                            <label className="mr-2">Name:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="name"
                                value={dataCV3.name}
                                onChange={handleChangeDataCV3}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Experience:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="experience"
                                value={dataCV3.experience}
                                onChange={handleChangeDataCV3}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill FE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillFE"
                                value={dataCV3.skillFE}
                                onChange={handleChangeDataCV3}
                            >
                                <option value="None">None</option>
                                <option value="NextJS">NextJS</option>
                                <option value="ReactJS">React.js</option>
                                <option value="Angular">Angular.js</option>
                                <option value="VueJS">Vue.js</option>
                                <option value="ReactNative">React Native</option>

                            </select>
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill BE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillBE"
                                value={dataCV3.skillBE}
                                onChange={handleChangeDataCV3}
                            >
                                <option value="None">None</option>
                                <option value="PHP">PHP</option>
                                <option value="Java">Java</option>
                                <option value="C#">C#</option>
                                <option value="Javascript">Javascript</option>
                                <option value="Python">Python</option>
                                <option value="Lavarel">Lavarel</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mb-3 flex justify-center mx-auto">
                <div className="justify-center sm:flex-row flex-col">
                    <div className="flex p-4 w-full">
                        <div className="flex mr-2">
                            <label className="mr-2">Name:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="name"
                                value={dataCV4.name}
                                onChange={handleChangeDataCV4}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Experience:</label>
                            <input
                                type="text"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder=""
                                name="experience"
                                value={dataCV4.experience}
                                onChange={handleChangeDataCV4}
                            />
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill FE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillFE"
                                value={dataCV4.skillFE}
                                onChange={handleChangeDataCV4}
                            >
                                <option value="None">None</option>
                                <option value="NextJS">NextJS</option>
                                <option value="ReactJS">React.js</option>
                                <option value="Angular">Angular.js</option>
                                <option value="VueJS">Vue.js</option>
                                <option value="ReactNative">React Native</option>

                            </select>
                        </div>
                        <div className="flex mr-2">
                            <label className="mr-2">Skill BE:</label>
                            <select
                                id="mySelect"
                                className="outline-none bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-auto  h-9 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                name="skillBE"
                                value={dataCV4.skillBE}
                                onChange={handleChangeDataCV4}
                            >
                                <option value="None">None</option>
                                <option value="PHP">PHP</option>
                                <option value="Java">Java</option>
                                <option value="C#">C#</option>
                                <option value="Javascript">Javascript</option>
                                <option value="Python">Python</option>
                                <option value="Lavarel">Lavarel</option>
                            </select>
                        </div>
                    </div>
                    <button
                        className="text-white px-9 ml-3 py-[6px] z-10 rounded font-bold bg-gray-800 float-right mr-6"
                        onClick={getListCV}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>

    )
}
export default GenCV;