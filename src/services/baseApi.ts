import axios, { type AxiosInstance } from "axios";

const createApiClient = (
  baseURL: string,
  defaultParams: Record<string, unknown> = {}
): AxiosInstance => {
  return axios.create({
    baseURL,
    timeout: 10000,
    params: {
      ...defaultParams,
    },
  });
};

export default createApiClient;
