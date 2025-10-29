import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchCompanyType = createAsyncThunk("company/get", async () => {
  try {
    const response = await axios.get(`${endpoints.companyget}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postCompanyType = createAsyncThunk(
  "companyType/post",
  async (companyTypePostJSON) => {
    // console.log("hhhhhhhhhhhh",newcompanyTypePostJSON);

    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.post(
        endpoints.companypost,
        companyTypePostJSON,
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
export const updateCompanyType = createAsyncThunk(
  "companyType/put",
  async (companyTypeUpdateJSON) => {
    // console.log("..............update",newcompanyTypeUpdateJSON);
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.companyupdate}?id=${companyTypeUpdateJSON.Id}`,
        companyTypeUpdateJSON,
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

export const deleteCompanyType = createAsyncThunk(
  "companyType/delete",
  async (companyTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      // console.log('came into reducer', newcompanyTypeDeleteId)
      const response = await axios.delete(
        `${endpoints.companydelete}?id=${companyTypeDeleteId}`,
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
    fetchCompanyTypeData: [],
    companyTypeDataFetchStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteCompanyTypeData: [],
    companyTypeDataDeleteStatus: statusCodes.IDLE,
  },
  putData: {
    putCompanyTypeData: [],
    companyTypeDataPutStatus: statusCodes.IDLE,
  },
  postData: {
    postCompanyTypeData: [],
    companyTypeDataPostStatus: statusCodes.IDLE,
  },
};

const newcompanyTypeSlice = createSlice({
  name: "newcompanyType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCompanyType.pending, (state) => {
      state.fetchData.companyTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCompanyType.fulfilled, (state, action) => {
      state.fetchData.fetchCompanyTypeData = action.payload;
      state.fetchData.companyTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCompanyType.rejected, (state, action) => {
      state.fetchData.fetchCompanyTypeData = action.error.message;
      state.fetchData.companyTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteCompanyType.pending, (state) => {
      state.deleteData.companyTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteCompanyType.fulfilled, (state, action) => {
      state.deleteData.deletecompanyTypeData = action.payload;
      state.deleteData.companyTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteCompanyType.rejected, (state, action) => {
      state.deleteData.deletecompanyTypeData = action.error.message;
      state.deleteData.companyTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(postCompanyType.pending, (state) => {
      state.postData.companyTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postCompanyType.fulfilled, (state, action) => {
      state.postData.pnewCompanyTypeData = action.payload;
      state.postData.companyTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postCompanyType.rejected, (state, action) => {
      state.postData.postCompanyTypeData = action.error.message;
      state.postData.companyTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updateCompanyType.pending, (state) => {
      state.putData.companyTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateCompanyType.fulfilled, (state, action) => {
      state.putData.putCompanyTypeData = action.payload;
      state.putData.companyTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateCompanyType.rejected, (state, action) => {
      state.putData.putCompanyTypeData = action.error.message;
      state.putData.companyTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default newcompanyTypeSlice.reducer;
