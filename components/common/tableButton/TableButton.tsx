import { useState, type ReactElement } from "react";
import Loading from "../loading/Loading";

type TableButtonType = {
  color: string;
  text?: string;
  customeText?: ReactElement;
  onClick: () => void;
  class?: string;
};

const TableButton = ({ ...props }: TableButtonType) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);

    try {
      props.onClick();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        className={`text-[#fff] font-semibold px-[10px] py-[7.5px] rounded-[5px] border-none hover:opacity-80 w-[42.5px] h-[42.5px] flex justify-center items-center ${props.class}`}
        style={{ backgroundColor: props.color }}
        onClick={handleClick}
      >
        {isLoading && <Loading />}
        {!isLoading && props.text ? props.text : props.customeText}
      </button>
    </>
  );
};

export default TableButton;
