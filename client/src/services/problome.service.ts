import axios from "axios";
import { API_ENDPOINTS } from "../api/apiConfig";
import { ProblemFormValues } from "../schema/problome.schema";
import axiosInstance from "../utils/axiosConfig";

export const ProblemService = {
  async createProblem(data: ProblemFormValues) {
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);

      if (data.location) {
        formData.append("location", JSON.stringify(data.location));
      }

      Object.entries(data).forEach(([key, value]) => {
        if (key === "image" && value instanceof File) {
          formData.append("image", value);
        }
      });

      // console.log("FormData contents:");
      // for (const [key, value] of formData.entries()) {
      //   console.log(key, value);
      // }

      const response = await axiosInstance.post(
        API_ENDPOINTS.PROBLOME.CREATE,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const serverError = error.response.data;
        throw new Error(serverError.error || "Failed to create problem");
      }
      throw new Error("Network error occurred. Please try again.");
    }
  },

  async getProblems(userId?: string) {
    try {
      const response = await axiosInstance.get(
        userId
          ? `${API_ENDPOINTS.PROBLOME.GET_ALL}?userId=${userId}`
          : API_ENDPOINTS.PROBLOME.GET_ALL
      );

      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const serverError = error.response.data;
        throw new Error(serverError.error || "Failed to fetch problems");
      }
      throw new Error("Network error occurred. Please try again.");
    }
  },

  async getProblemById(problomeId: string) {
    try {
      console.log("enter in service : ", problomeId);
      const response = await axiosInstance.get(
        `${API_ENDPOINTS.PROBLOME.GET_BY_ID}/${problomeId}`
      );

      // console.log("response in get single problomes : ", response.data);

      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        const serverError = error.response.data;
        throw new Error(serverError.error || "Failed to fetch problem");
      }
      throw new Error("Network error occurred. Please try again.");
    }
  },
};
