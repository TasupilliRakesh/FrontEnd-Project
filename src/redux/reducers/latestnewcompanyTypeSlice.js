import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const fetchLatestnewcompanyType = createAsyncThunk(
  "latestnewcompanyType/get",
  async () => {
    try {
      const response = await axios.get(endpoints.latestnewcompanyget);
      // console.log("the get response", response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postLatestnewcompanyType = createAsyncThunk(
  "latestnewcompanyType/post",
  async (latestnewcompanyTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.post(
        endpoints.latestnewcompanypost,
        latestnewcompanyTypePostJSON,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      // console.log('came out of response', response.data)
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateLatestnewcompanyType = createAsyncThunk(
  "latestnewcompanyType/put",
  async (latestnewcompanyTypeUpdateJSON) => {
    // console.log("..............update",latestnewcompanyTypeUpdateJSON);
    try {
      const response = await axios.put(
        `${endpoints.latestnewcompanyupdate}?id=${latestnewcompanyTypeUpdateJSON.latestnewcompanyId}`,
        latestnewcompanyTypeUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // console.log('came out of response', response.data)
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteLatestnewcompanyType = createAsyncThunk(
  "latestnewcompanyType/delete",
  async (latestnewcompanyTypeDeleteId) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.delete(
        `${endpoints.latestnewcompanydelete}?id=${latestnewcompanyTypeDeleteId}`,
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
    fetchLatestnewcompanyTypeData: [],
    latestnewcompanyTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postLatestnewcompanyTypeData: [],
    latestnewcompanyTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putLatestnewcompanyTypeData: [],
    latestnewcompanyTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteLatestnewcompanyTypeData: [],
    latestnewcompanyTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const latestnewcompanyTypeSlice = createSlice({
  name: "latestnewcompanyType",
  initialState,
  reducers: {
    resetLatestnewcompanyReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchLatestnewcompanyType.pending, (state) => {
      state.fetchData.latestnewcompanyTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchLatestnewcompanyType.fulfilled, (state, action) => {
      state.fetchData.fetchLatestnewcompanyTypeData = action.payload;
      state.fetchData.latestnewcompanyTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchLatestnewcompanyType.rejected, (state, action) => {
      state.fetchData.fetchLatestnewcompanyTypeData = action.error.message;
      state.fetchData.latestnewcompanyTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postLatestnewcompanyType.pending, (state) => {
      state.postData.latestnewcompanyTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postLatestnewcompanyType.fulfilled, (state, action) => {
      state.postData.postLatestnewcompanyTypeData = action.payload;
      state.postData.latestnewcompanyTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postLatestnewcompanyType.rejected, (state, action) => {
      state.postData.postLatestnewcompanyTypeData = action.error.message;
      state.postData.latestnewcompanyTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteLatestnewcompanyType.pending, (state) => {
      state.deleteData.latestnewcompanyTypeDataDeleteStatus =
        statusCodes.LOADING;
    });
    builder.addCase(deleteLatestnewcompanyType.fulfilled, (state, action) => {
      state.deleteData.deleteLatestnewcompanyTypeData = action.payload;
      state.deleteData.latestnewcompanyTypeDataDeleteStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(deleteLatestnewcompanyType.rejected, (state, action) => {
      state.deleteData.deleteLatestnewcompanyTypeData = action.error.message;
      state.deleteData.latestnewcompanyTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateLatestnewcompanyType.pending, (state) => {
      state.putData.latestnewcompanyTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateLatestnewcompanyType.fulfilled, (state, action) => {
      state.putData.putLatestnewcompanyTypeData = action.payload;
      state.putData.latestnewcompanyTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateLatestnewcompanyType.rejected, (state, action) => {
      state.putData.putLatestnewcompanyTypeData = action.error.message;
      state.putData.latestnewcompanyTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const { resetLatestnewcompanyReducers } =
  latestnewcompanyTypeSlice.actions;
export default latestnewcompanyTypeSlice.reducer;
