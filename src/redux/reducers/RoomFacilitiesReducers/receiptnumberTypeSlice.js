import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchReceiptnumberTimeType = createAsyncThunk(
  "receiptnumberType/get",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      // const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(`${endpoints.receiptnumberget}/${hotelId}`, {
        //   headers: {
        //     Authorization:
        //       `Bearer ${userData.token}`,
        //   },
      });
      // console.log("the get receipt number response", response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postReceiptnumberType = createAsyncThunk(
  "receiptnumberType/post",
  async (receiptnumberTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      // const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.post(
        `${endpoints.receiptnumberpost}?hotelId=${hotelId}`,
        { receiptNumber: receiptnumberTypePostJSON.receiptNumbe },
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

export const updateReceiptnumberType = createAsyncThunk(
  "receiptnumberType/put",
  async (receiptnumberTypeUpdateJSON) => {
    // console.log("......",receiptnumberTypeUpdateJSON.receiptId);
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.receiptnumberupdate}?id=${receiptnumberTypeUpdateJSON.receiptId}`,
        { receiptNumber: receiptnumberTypeUpdateJSON.receiptNumber },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      //   console.log("........update",response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteReceiptnumberType = createAsyncThunk(
  "receiptnumberType/delete",
  async (receiptnumberTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.receiptnumberdelete}?id=${receiptnumberTypeDeleteId}`,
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
    fetchReceiptnumberTypeData: [],
    receiptnumberTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postReceiptnumberTypeData: [],
    receiptnumberTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putReceiptnumberTypeTypeData: [],
    receiptnumberTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteReceiptnumberTypeData: [],
    receiptnumberTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const receiptnumberTypeSlice = createSlice({
  name: "receiptnumberType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchReceiptnumberTimeType.pending, (state) => {
      state.fetchData.receiptnumberTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchReceiptnumberTimeType.fulfilled, (state, action) => {
      state.fetchData.fetchReceiptnumberTypeData = action.payload;
      state.fetchData.receiptnumberTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchReceiptnumberTimeType.rejected, (state, action) => {
      state.fetchData.fetchReceiptnumberTypeData = action.error.message;
      state.fetchData.receiptnumberTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postReceiptnumberType.pending, (state) => {
      state.postData.receiptnumberTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postReceiptnumberType.fulfilled, (state, action) => {
      state.postData.postReceiptnumberTypeData = action.payload;
      state.postData.receiptnumberTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postReceiptnumberType.rejected, (state, action) => {
      state.postData.postReceiptnumberTypeData = action.error.message;
      state.postData.receiptnumberTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteReceiptnumberType.pending, (state) => {
      state.deleteData.receiptnumberTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteReceiptnumberType.fulfilled, (state, action) => {
      state.deleteData.deleteReceiptnumberTypeData = action.payload;
      state.deleteData.receiptnumberTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteReceiptnumberType.rejected, (state, action) => {
      state.deleteData.deleteReceiptnumberTypeData = action.error.message;
      state.deleteData.receiptnumberTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateReceiptnumberType.pending, (state) => {
      state.putData.receiptnumberTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateReceiptnumberType.fulfilled, (state, action) => {
      state.putData.putReceiptnumberTypeTypeData = action.payload;
      state.putData.receiptnumberTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateReceiptnumberType.rejected, (state, action) => {
      state.putData.putReceiptnumberTypeTypeData = action.error.message;
      state.putData.receiptnumberTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default receiptnumberTypeSlice.reducer;
