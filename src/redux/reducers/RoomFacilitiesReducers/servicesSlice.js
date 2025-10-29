import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchServices = createAsyncThunk("services/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getServicesEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postServices = createAsyncThunk(
  "services/post",
  async (servicesPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postServicesEndpoint}?hotelId=${hotelId}`,
        servicesPostJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateServices = createAsyncThunk(
  "services/put",
  async (servicesUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateServicesEndpoint}?id=${servicesUpdateJSON.serviceId}`,
        servicesUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteServices = createAsyncThunk(
  "services/delete",
  async (servicesDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteServicesEndpoint}?id=${servicesDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
const initialState = {
  fetchData: {
    fetchServicesData: [],
    servicesDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postServicesData: [],
    servicesDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putServicesData: [],
    servicesDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteServicesData: [],
    servicesDataDeleteStatus: statusCodes.IDLE,
  },
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchServices.pending, (state) => {
      state.fetchData.servicesDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchServices.fulfilled, (state, action) => {
      state.fetchData.fetchServicesData = action.payload;
      state.fetchData.servicesDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchServices.rejected, (state, action) => {
      state.fetchData.fetchServicesData = action.error.message;
      state.fetchData.servicesDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postServices.pending, (state) => {
      state.postData.servicesDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postServices.fulfilled, (state, action) => {
      state.postData.postServicesData = action.payload;
      state.postData.servicesDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postServices.rejected, (state, action) => {
      state.postData.postServicesData = action.error.message;
      state.postData.servicesDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteServices.pending, (state) => {
      state.deleteData.servicesDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteServices.fulfilled, (state, action) => {
      state.deleteData.deleteServicesData = action.payload;
      state.deleteData.servicesDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteServices.rejected, (state, action) => {
      state.deleteData.deleteServicesData = action.error.message;
      state.deleteData.servicesDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateServices.pending, (state) => {
      state.putData.servicesDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateServices.fulfilled, (state, action) => {
      state.putData.putServicesData = action.payload;
      state.putData.servicesDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateServices.rejected, (state, action) => {
      state.putData.putServicesData = action.error.message;
      state.putData.servicesDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default servicesSlice.reducer;
