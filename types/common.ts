export type Customer = {
  id?: number;
  createdDate?: Date;
  note?: string;
  fullName?: string;
  title?: string;
  company?: string;
  address?: string;
  message?: string;
  contactPage?: string;
  linkedIn?: string;
  isAccepted?: boolean;
  acceptedDate?: Date;
  extraNote?: string;
};

export type CustomerStatus = {
  id?: number;
  name?: string;
  meetingStatus?: string;
  linkedIn?: string;
  appointmentDate?: Date;
}

export type ModalPropsType = {
  onFinish: () => void;
  onCancle: () => void;
  isOpen?: boolean;
  data?: Customer;
  acceptanceStatus?: boolean;
  content?: string;
};
