import { Modal } from "flowbite-react";
import Image from "next/image";

interface IProps {
  showModalCreate: boolean;
  setShowModalCreate: (value: boolean) => void;
  image: string | null;
  setImageData: React.Dispatch<React.SetStateAction<string | null>>;
}

function ImageModal(props: Readonly<IProps>) {
  const { showModalCreate, setShowModalCreate, image, setImageData } = props;

  const handleCloseModal = () => {
    setShowModalCreate(false);
    setImageData(null);
  };

  return (

    <Modal
      show={showModalCreate}
      onClose={() => handleCloseModal()}
      dismissible
    >
      <Modal.Header>Image</Modal.Header>
      <Modal.Body className='flex justify-center items-center p-4 overflow-hidden'>
        <Image
          src={image ?? "/default-image.png"}
          alt='Image'
          width={500}
          height={500}
          className='w-full h-auto max-h-[70vh] object-contain'
        />
      </Modal.Body>
    </Modal>

  );
}

export default ImageModal;
