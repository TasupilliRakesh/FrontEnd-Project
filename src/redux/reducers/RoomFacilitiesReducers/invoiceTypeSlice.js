import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchInvoiceType = createAsyncThunk(
  "invoiceType/get",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.get(`${endpoints.getInvoiceTypeEndpoint}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postInvoiceType = createAsyncThunk(
  "invoiceType/post",
  async (invoiceTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postInvoiceTypeEndpoint}?hotelId=${hotelId}`,
        invoiceTypePostJSON,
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

export const updateInvoiceType = createAsyncThunk(
  "invoiceType/put",
  async (invoiceTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateInvoiceTypeEndpoint}?id=${invoiceTypeUpdateJSON.voiceid}`,
        { invoice: invoiceTypeUpdateJSON.invoice },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteInvoiceType = createAsyncThunk(
  "invoiceType/delete",
  async (invoiceTypeDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteInvoiceTypeEndpoint}?id=${invoiceTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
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
    fetchInvoiceTypeData: [],
    invoiceTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postInvoiceTypeData: [],
    invoiceTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putInvoiceTypeData: [],
    invoiceTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteInvoiceTypeData: [],
    invoiceTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const invoiceTypeSlice = createSlice({
  name: "roomsType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchInvoiceType.pending, (state) => {
      state.fetchData.invoiceTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchInvoiceType.fulfilled, (state, action) => {
      state.fetchData.fetchInvoiceTypeData = action.payload;
      state.fetchData.invoiceTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchInvoiceType.rejected, (state, action) => {
      state.fetchData.fetchInvoiceTypeData = action.error.message;
      state.fetchData.invoiceTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postInvoiceType.pending, (state) => {
      state.postData.invoiceTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postInvoiceType.fulfilled, (state, action) => {
      state.postData.postInvoiceTypeData = action.payload;
      state.postData.invoiceTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postInvoiceType.rejected, (state, action) => {
      state.postData.postInvoiceTypeData = action.error.message;
      state.postData.invoiceTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteInvoiceType.pending, (state) => {
      state.deleteData.invoiceTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteInvoiceType.fulfilled, (state, action) => {
      state.deleteData.deleteInvoiceTypeData = action.payload;
      state.deleteData.invoiceTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteInvoiceType.rejected, (state, action) => {
      state.deleteData.deleteInvoiceTypeData = action.error.message;
      state.deleteData.invoiceTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateInvoiceType.pending, (state) => {
      state.putData.invoiceTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateInvoiceType.fulfilled, (state, action) => {
      state.putData.putInvoiceTypeData = action.payload;
      state.putData.invoiceTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateInvoiceType.rejected, (state, action) => {
      state.putData.putInvoiceTypeData = action.error.message;
      state.putData.invoiceTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default invoiceTypeSlice.reducer;
