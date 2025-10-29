import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchAdvanceType = createAsyncThunk(
  "advanceType/get",
  async () => {
    try {
      //const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.get(`${endpoints.advanceget}/${hotelId}`, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      });
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
export const postAdvanceType = createAsyncThunk(
  "advanceType/post   ",
  async (advanceTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const { hotelId } = getAuthData();
      const response = await axios.post(
        // get the bookingId from the reservation page
        //`${endpoints.advancepost   }`,
        `${endpoints.advanceSave}/${advanceTypePostJSON.bookingId}/${hotelId}`,
        {
          guestName: advanceTypePostJSON.guestName,
          bookingId: advanceTypePostJSON.bookingId,
          balance: advanceTypePostJSON.balance,
          companyName: advanceTypePostJSON.companyName,
          grossAmount: advanceTypePostJSON.grossAmount,
          presentPaid: advanceTypePostJSON.presentPaid,
          receiptNo: advanceTypePostJSON.receiptNo,
          roomNo: advanceTypePostJSON.roomNo,
          advancedType: advanceTypePostJSON.advancedType,
          loggedUserName: advanceTypePostJSON.loggedUserName,
          remainingBalance: advanceTypePostJSON.remainingBalance,
          date: advanceTypePostJSON.date,
          time: advanceTypePostJSON.time,
          previousAdvance: advanceTypePostJSON.previousAdvance,
          previousBalance: advanceTypePostJSON.balance,
          paymentModes: advanceTypePostJSON.paymentModes,
          paidStatus: advanceTypePostJSON.paidStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);
export const putAdvanceType = createAsyncThunk(
  "advanceType/put",
  async (advanceTypePutJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));

      const response = await axios.put(
        `${endpoints.advanceUpdate}/${advanceTypePutJSON.advancedId}`,
        {
          guestName: advanceTypePutJSON.guestName,
          bookingId: advanceTypePutJSON.bookingId,
          balance: advanceTypePutJSON.balance,
          grossAmount: advanceTypePutJSON.grossAmount,
          presentPaid: advanceTypePutJSON.presentPaid,
          receiptNo: advanceTypePutJSON.receiptNo,
          // receiptNo: advanceTypePutJSON.receiptNo,
          roomNo: advanceTypePutJSON.roomNo,
          advancedType: advanceTypePutJSON.advancedType,
          companyName: advanceTypePutJSON.companyName,
          loggedUserName: advanceTypePutJSON.loggedUserName,
          remainingBalance: advanceTypePutJSON.remainingBalance,
          date: advanceTypePutJSON.date,
          time: advanceTypePutJSON.time,
          previousAdvance: advanceTypePutJSON.previousAdvance,
          previousBalance: advanceTypePutJSON.balance,
          paymentModes: advanceTypePutJSON.paymentModes,
        },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);
export const deleteAdvanceType = createAsyncThunk(
  "advanceType/delete ",

  async (advanceTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));

      const response = await axios.delete(
        //`${endpoints.advancedelete}?advanceServiceId=${advanceTypeDeleteId}`,
        //`https://hotel.nssorg.com/NSS/Advanced/deleteBy/${advanceTypeDeleteId}`,

        `${endpoints.advanceDelete}?id=${advanceTypeDeleteId}`,
        // `https://hotel.nssorg.com/NSS/Advanced/deleteBybookingIdStoreInTrash?bookingId=${advanceTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);

const initialState = {
  fetchData: {
    fetchAdvanceTypeData: [],
    advanceTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postAdvanceTypeData: [],
    advanceTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putAdvanceTypeData: [],
    advanceTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteAdvanceTypeData: [],
    advanceTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const advanceTypeSlice = createSlice({
  name: "advanceType",
  initialState,
  reducers: {
    resetAdvanceReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAdvanceType.pending, (state) => {
      state.fetchData.advanceTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchAdvanceType.fulfilled, (state, action) => {
      state.fetchData.fetchAdvanceTypeData = action.payload;
      state.fetchData.advanceTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchAdvanceType.rejected, (state, action) => {
      state.fetchData.fetchAdvanceTypeData = action.error.message;
      state.fetchData.advanceTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postAdvanceType.pending, (state) => {
      state.postData.advanceTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postAdvanceType.fulfilled, (state, action) => {
      state.postData.postAdvanceTypeData = action.payload;
      state.postData.advanceTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postAdvanceType.rejected, (state, action) => {
      state.postData.postAdvanceTypeData = action.error.message;
      state.postData.advanceTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteAdvanceType.pending, (state) => {
      state.deleteData.advanceTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteAdvanceType.fulfilled, (state, action) => {
      state.deleteData.deleteAdvanceTypeData = action.payload;
      state.deleteData.advanceTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteAdvanceType.rejected, (state, action) => {
      state.deleteData.deleteAdvanceTypeData = action.error.message;
      state.deleteData.advanceTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(putAdvanceType.pending, (state) => {
      state.putData.advanceTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(putAdvanceType.fulfilled, (state, action) => {
      state.putData.putAdvanceTypeData = action.payload;
      state.putData.advanceTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(putAdvanceType.rejected, (state, action) => {
      state.putData.putAdvanceTypeData = action.error.message;
      state.putData.advanceTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});
export const { resetAdvanceReducers } = advanceTypeSlice.actions;
export default advanceTypeSlice.reducer;
