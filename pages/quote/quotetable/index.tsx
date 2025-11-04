import React, { Fragment, useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import formatDate from "./formatDate";
import { IBlog } from "@/types/backend";
import CreateModalQuote from "./createModal";
import EditModalQuote from "./editModalQuote";
import Image from "next/image";
import { MdModeEdit, MdDelete } from "react-icons/md";
import ImageModal from "./imageModal";
import TextWithLinks from "./TextWithLinks";

export interface Quote {
  id: number;
  catName: string;
  lastSend: string;
  totalSend: number;
  quote: string;
  catID: number;
  image: string;
}

export const categories = [
  { id: 1, name: "Dev" },
  { id: 2, name: "BA" },
  { id: 3, name: "Michael" },
  { id: 4, name: "All" },
  { id: 5, name: "Sales" },
  { id: 6, name: "Marketing" },
  { id: 7, name: "Leader" },
];

interface QuoteTableProps {
  page: number;
  listQuotes: Quote[];
  setListQuotes: React.Dispatch<React.SetStateAction<Quote[]>>;
  isAddQuote: boolean;
  setIsAddQuote: (input: boolean) => void;
  setTotalPage: React.Dispatch<React.SetStateAction<number>>;
}

const QuoteTable: React.FC<QuoteTableProps> = ({
  page,
  listQuotes,
  setListQuotes,
  setIsAddQuote,
  isAddQuote,
  setTotalPage,
}) => {
  const [blog, setBlog] = useState<IBlog | null>(null);
  const [isCallList, setIsCallList] = useState<boolean>(false);
  const [isEditQuote, setIsEditQuote] = useState(false);
  const [quoteData, setQuoteData] = useState<Quote | null>(null);
  const [isImageModal, setIsImageModal] = useState(false);
  const [imageData, setImageData] = useState<string | null>(null);

  useEffect(() => {
    const fetchListQuote = async () => {
      try {
        const result = await axios.get(
          `https://biddingpost-001-site4.btempurl.com/api/QuoteAPI/ReadQuote?pageSize=10&pageNumber=${page}`,
        );
        if (Array.isArray(result.data.data)) {
          setListQuotes(result.data.data);
          setTotalPage(result.data.totalPages);
        }
      } catch (error) {
        console.error("Error fetching quotes: ", error);
      }
    };
    fetchListQuote();
  }, [page]);

  const fetchListQuote = async () => {
    try {
      const result = await axios.get(
        `https://biddingpost-001-site4.btempurl.com/api/QuoteAPI/ReadQuote?pageSize=10&pageNumber=${page}`,
      );
      if (Array.isArray(result.data.data)) {
        setListQuotes(result.data.data);
      }
    } catch (error) {
      console.error("Error fetching quotes: ", error);
    }
  };

  const handleDeleteQuote = async (quoteId: number) => {
    try {
      const res = await axios.delete(
        `https://biddingpost-001-site4.btempurl.com/api/QuoteAPI/DeleteQuote?id=${quoteId}`,
      );
      if (res.data) {
        setListQuotes((prevQuotes) =>
          prevQuotes.filter((item) => item.id !== quoteId),
        );
        toast.success("Deleted Successfully", {
          autoClose: 3000,
        });
      }
    } catch (error) {
      toast.error("Failed to delete. Please try again.", {
        autoClose: 3000,
      });
    }
  };

  const handlerEditQuote = (index: number) => {
    const quote = listQuotes.find((_, i) => i === index);
    if (quote) {
      setQuoteData({ ...quote });
      setIsEditQuote(true);
    }
  };

  const handleOpenImage = (url: string) => {
    setIsImageModal(true);
    setImageData(url);
  };

  return (
    <>
      <CreateModalQuote
        showModalCreate={isAddQuote}
        setShowModalCreate={setIsAddQuote}
        fetchListQuote={fetchListQuote}
      />
      <EditModalQuote
        showModalCreate={isEditQuote}
        setShowModalCreate={setIsEditQuote}
        quoteData={quoteData}
        setQuoteData={setQuoteData}
        fetchListQuote={fetchListQuote}
      />
      <ImageModal
        showModalCreate={isImageModal}
        setShowModalCreate={setIsImageModal}
        image={imageData}
        setImageData={setImageData}
      />
      <div>
        <div className='relative overflow-x-auto'>
          <table className='sm:w-full md:w-11/12 m-auto text-sm text-gray-500 dark:text-gray-400'>
            <thead className='text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400'>
              <tr className='py-2'>
                <th scope='col' className='px-6 py-2 text-center'>
                  ID
                </th>
                <th scope='col' className='px-6 py-2 text-left w-12'>
                  Quote
                </th>
                <th scope='col' className='px-6 py-2 text-left'>
                  Category
                </th>
                <th scope='col' className='px-6 py-2 text-left'>
                  Image
                </th>
                <th scope='col' className='px-6 py-2 text-left'>
                  LastSend
                </th>
                <th scope='col' className='px-6 py-2 text-center'>
                  TotalSend
                </th>
                <th scope='col' className='px-6 py-2 text-center'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {listQuotes?.map((quote, key: number) => (
                <tr
                  key={quote.id}
                  className='bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                >
                  <th
                    scope='row'
                    className='px-6 py-2 font-medium text-gray-900 whitespace-nowrap dark:text-white'
                  >
                    {quote.id}
                  </th>
                  <td className='px-6 py-2 text-left w-[500px] overflow-hidden text-ellipsis'>
                    {TextWithLinks({ text: quote.quote })}
                  </td>
                  <td className='px-6 py-2 text-left'>
                    {categories.find((cate) => cate.id === quote.catID)?.name ??
                      "Unknown"}
                  </td>
                  <td className='px-6 py-2 w-[150px]'>
                    {quote.image ? (
                      <Image
                        src={quote.image ?? ""}
                        width={50}
                        height={50}
                        alt='Image'
                        className='cursor-pointer'
                        onClick={() => handleOpenImage(quote.image)}
                      />
                    ) : (
                      <Fragment />
                    )}
                  </td>
                  <td className='px-6 py-2'>{formatDate(quote.lastSend)}</td>
                  <td className='px-6 py-2 text-center'>{quote.totalSend}</td>
                  <td className='text-center'>
                    <button
                      type='button'
                      className='focus:outline-none text-gray-800 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800 mr-2'
                      onClick={() => handlerEditQuote(key)}
                    >
                      <MdModeEdit />
                    </button>
                    <button
                      type='button'
                      className='focus:outline-none text-gray-800 focus:ring-2 focus:ring-gray-300 font-medium rounded-lg text-sm px-3 py-2 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800'
                      onClick={() => handleDeleteQuote(quote.id)}
                    >
                      <MdDelete />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default QuoteTable;
