import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchNewCompanyType = createAsyncThunk(
  "newcompany/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(`${endpoints.newcompany}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postNewCompanyType = createAsyncThunk(
  "newcompanyType/post",
  async (newcompanyTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.newcompanypost}?hotelId=${hotelId}`,
        newcompanyTypePostJSON,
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
export const updateNewCompanyType = createAsyncThunk(
  "newcompanyType/put",
  async (newcompanyTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.newcompanyupdate}?id=${newcompanyTypeUpdateJSON.newcompanyId}`,
        newcompanyTypeUpdateJSON,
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

export const deleteNewCompanyType = createAsyncThunk(
  "newcompanyType/delete",
  async (newcompanyTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      // console.log('came into reducer', newcompanyTypeDeleteId)
      const response = await axios.delete(
        `${endpoints.newcompanydelete}?id=${newcompanyTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      // console.log('came out of response', response.data)
      return response.data;
    } catch (e) {
      // console.log('cameintoerror', e)
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchnewCompanyTypeData: [],
    newcompanyTypeDataFetchStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletenewcompanyTypeData: [],
    newcompanyTypeDataDeleteStatus: statusCodes.IDLE,
  },
  putData: {
    putnewCompanyTypeData: [],
    newcompanyTypeDataPutStatus: statusCodes.IDLE,
  },
  postData: {
    postnewCompanyTypeData: [],
    newcompanyTypeDataPostStatus: statusCodes.IDLE,
  },
};

const newcompanyTypeSlice = createSlice({
  name: "newcompanyType",
  initialState,
  reducers: {
    resetCompanyReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchNewCompanyType.pending, (state) => {
      state.fetchData.newcompanyTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchNewCompanyType.fulfilled, (state, action) => {
      state.fetchData.fetchnewCompanyTypeData = action.payload;
      state.fetchData.newcompanyTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchNewCompanyType.rejected, (state, action) => {
      state.fetchData.fetchnewCompanyTypeData = action.error.message;
      state.fetchData.newcompanyTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteNewCompanyType.pending, (state) => {
      state.deleteData.newcompanyTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteNewCompanyType.fulfilled, (state, action) => {
      state.deleteData.deletenewcompanyTypeData = action.payload;
      state.deleteData.newcompanyTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteNewCompanyType.rejected, (state, action) => {
      state.deleteData.deletenewcompanyTypeData = action.error.message;
      state.deleteData.newcompanyTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(postNewCompanyType.pending, (state) => {
      state.postData.newcompanyTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postNewCompanyType.fulfilled, (state, action) => {
      state.postData.postnewCompanyTypeData = action.payload;
      state.postData.newcompanyTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postNewCompanyType.rejected, (state, action) => {
      state.postData.postnewCompanyTypeData = action.error.message;
      state.postData.newcompanyTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updateNewCompanyType.pending, (state) => {
      state.putData.newcompanyTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateNewCompanyType.fulfilled, (state, action) => {
      state.putData.putnewCompanyTypeData = action.payload;
      state.putData.newcompanyTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateNewCompanyType.rejected, (state, action) => {
      state.putData.putnewCompanyTypeData = action.error.message;
      state.putData.newcompanyTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});
export const { resetCompanyReducers } = newcompanyTypeSlice.actions;

export default newcompanyTypeSlice.reducer;
