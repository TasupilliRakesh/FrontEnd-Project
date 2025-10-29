import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchNewCompanyGetType = createAsyncThunk(
  "newcompanyget/get",
  async () => {
    try {
      const response = await axios.get(`${endpoints.newcompany1}`);
      // console.log("the new company get response.........", response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchnewCompanyGetTypeData: [],
    newcompanygetTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const newcompanyTypeSlice = createSlice({
  name: "newcompanyType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchNewCompanyGetType.pending, (state) => {
      state.fetchData.newcompanygetTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchNewCompanyGetType.fulfilled, (state, action) => {
      state.fetchData.fetchnewCompanyGetTypeData = action.payload;
      state.fetchData.newcompanygetTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchNewCompanyGetType.rejected, (state, action) => {
      state.fetchData.fetchnewCompanyGetTypeData = action.error.message;
      state.fetchData.newcompanygetTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default newcompanyTypeSlice.reducer;
