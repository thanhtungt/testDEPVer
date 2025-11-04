import axios from "axios";
import { Button, Label, Modal, Textarea, Radio } from "flowbite-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { categories, Quote } from ".";

interface IProps {
  showModalCreate: boolean;
  setShowModalCreate: (value: boolean) => void;
  quoteData: Quote | null;
  setQuoteData: React.Dispatch<React.SetStateAction<Quote | null>>;
  fetchListQuote: () => void;
}

function EditModalQuote(props: Readonly<IProps>) {
  const {
    showModalCreate,
    setShowModalCreate,
    quoteData,
    setQuoteData,
    fetchListQuote,
  } = props;
  const [image, setImage] = useState<string | null>();

  useEffect(() => {
    setImage(quoteData?.image);
  }, [quoteData?.image]);

  const handleCloseModal = () => {
    setImage(null);
    setShowModalCreate(false);
  };

  const handleSubmit = async () => {
    try {
      await axios
        .put(
          `https://biddingpost-001-site4.btempurl.com/api/QuoteAPI/UpdateQuote?id=${quoteData?.id}`,
          { ...quoteData, image },
        )
        .then((response) => {
          if (response) {
            toast.success("Update quote succeeded!");
            handleCloseModal();
            fetchListQuote();
          }
        })
        .catch((error) => {
          console.log("Error:", error);
          toast.error("Failed to update quote.");
        });
    } catch (error) {
      console.log(">> error: ", error);
      toast.error("An unexpected error occurred.");
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("Attachments", selectedFile);
    formData.append("Type", "quote");

    try {
      const response = await axios.post(
        "https://biddingpost-001-site4.btempurl.com/api/UploadAPI/PostFormData",
        formData,
        {
          headers: {
            Accept: "*/*",
          },
        },
      );

      if (response) {
        const data = JSON.parse(response.data.replace(/,\s*$/, ""));
        setImage(`https://biddingpost-001-site4.btempurl.com/${data.Url}`);
      }
    } catch (error) {
      setImage(null);
      console.error("Lỗi khi tải lên:", error);
    }
  };

  return (

    <Modal show={showModalCreate} onClose={() => handleCloseModal()} dismissible>
      <Modal.Header>Edit Quote</Modal.Header>
      <Modal.Body>
        <div className='space-y-6'>
          <div>
            <div className='mb-2 block'>
              <Label htmlFor='imageUpload' value='Upload Image' />
              <input
                id='imageUpload'
                type='file'
                accept='image/*'
                onChange={handleFileChange}
                className='block w-full mt-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50'
              />
              {image && (
                <div className='mt-2'>
                  <Image
                    src={image}
                    alt='Preview'
                    className='mt-1 max-h-40 max-w-40 rounded-md border'
                    width={500}
                    height={500}
                  />
                </div>
              )}
            </div>
            <div className='mb-2 block'>
              <Label htmlFor='category' value='Category' />
              <div className='flex flex-row gap-4'>
                {categories.map((cate) => (
                  <label
                    key={cate.id}
                    className='flex items-center gap-2 cursor-pointer'
                  >
                    <Radio
                      id={`cate-${cate.id}`}
                      name='category'
                      value={cate.id}
                      checked={quoteData?.catID === cate.id}
                      onChange={(e) =>
                        setQuoteData((prev) =>
                          prev
                            ? { ...prev, catID: Number(e.target.value) }
                            : null,
                        )
                      }
                    />
                    <Label htmlFor={`cate-${cate.id}`}>{cate.name}</Label>
                  </label>
                ))}
              </div>
            </div>
            <div className='block'>
              <Label htmlFor='quote' value='Quote' />
              <Textarea
                id='quote'
                rows={5}
                placeholder='quote...'
                value={quoteData?.quote ?? ""}
                onChange={(e) =>
                  setQuoteData((prev) =>
                    prev ? { ...prev, quote: e.target.value } : null,
                  )
                }
                required
              />
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={handleSubmit}>Save</Button>
        <Button color='gray' onClick={() => handleCloseModal()}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>

  );
}

export default EditModalQuote;
