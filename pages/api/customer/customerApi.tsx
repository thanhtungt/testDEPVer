import type { Customer } from "@/types/common";
import axios from "axios";

const API = axios.create({
  baseURL: "https://biddingpost-001-site4.btempurl.com/api/LeadAPI/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getCustomers = async (
  page?: number,
  pageSize?: number,
  sortBy?: string,
  sortOrder?: "asc" | "desc",
  message_status?: string
) => {
  try {
    const res = await API.get("/GetConnection", {
      params: { page, pageSize, sortBy, sortOrder, message_status },
    });
    return res;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};

export const getCustomersStatus = async () => {
  try {
    const res = await API.get("/GetConnectionWithMeetingStatus");
    return res;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
};

export const postCustomer = async (data: Customer) => {
  try {
    const res = await API.post("/PostConnection", data);
    return res.data.data;
  } catch (error) {
    console.error("Error posting customer:", error);
    throw error;
  }
};

export const deleteCustomerById = async (id: string) => {
  try {
    const res = await API.delete(`/DeleteConnection/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error deleting customer:", error);
    throw error;
  }
};

export const editCustomerById = async (id: string, updateData: any) => {
  try {
    const res = await API.put(`/UpdateConnection/${id}`, updateData);
    return res.data.data;
  } catch (error) {
    console.error("Error deleting customer:", error);
    throw error;
  }
};
