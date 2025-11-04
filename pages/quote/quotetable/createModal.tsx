import axios from "axios";
import { Button, Label, Modal, Radio, Textarea } from "flowbite-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-toastify";
import { categories } from ".";

interface IProps {
  showModalCreate: boolean;
  setShowModalCreate: (value: boolean) => void;
  fetchListQuote: () => void;
}

function CreateModalQuote(props: IProps) {
  const { showModalCreate, setShowModalCreate, fetchListQuote } = props;
  const [quote, setQuote] = useState<string>("");
  const [category, setCategory] = useState<string>("3");
  const [image, setImage] = useState<string | null>(null);

  const handleCloseModal = () => {
    setQuote("");
    setCategory("");
    setImage("");
    setShowModalCreate(false);
  };

  const handleSubmit = () => {
    try {
      axios
        .post(
          "https://biddingpost-001-site4.btempurl.com/api/QuoteAPI/CreateQuote",
          {
            quote,
            CatID: Number(category) || 2,
            image,
          },
        )
        .then((response) => {
          if (response) {
            toast.success("Create new quote succeeded!");
            handleCloseModal();
            fetchListQuote();
          }
        })
        .catch((error) => {
          console.log("Error:", error);
          toast.error("Failed to create new quote.");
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

    <Modal
      show={showModalCreate}
      onClose={() => handleCloseModal()}
      dismissible
    >
      <Modal.Header>Add New Quote</Modal.Header>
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
              <Label htmlFor='quote' value='Quote' />
              <Textarea
                id='quote'
                rows={5}
                placeholder='quote...'
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                required
              />
            </div>
            <div className='block'>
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
                      checked={cate.id === Number(category)}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                    <Label htmlFor={`cate-${cate.id}`}>{cate.name}</Label>
                  </label>
                ))}
              </div>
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

export default CreateModalQuote;
