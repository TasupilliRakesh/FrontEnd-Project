import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const fetchRegistrationType = createAsyncThunk(
  "registerationType/get",
  async () => {
    try {
      const response = await axios.get(`${endpoints.registrationget}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postRegistrationType = createAsyncThunk(
  "registerationType/post",
  async (registerTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.post(
        endpoints.registrationpost,
        registerTypePostJSON
        // {
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );

      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchRegistrationTypeData: [],
    registrationTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRegistrationTypeData: [],
    registrationTypeDataPostStatus: statusCodes.IDLE,
  },
};

const registrationTypeSlice = createSlice({
  name: "registrationType",
  initialState,
  //   reducers: {
  //     resetLatestnewcompanyReducers: () => initialState,
  //   },
  reducers: {
    resetRegister: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRegistrationType.pending, (state) => {
      state.fetchData.registrationTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRegistrationType.fulfilled, (state, action) => {
      state.fetchData.fetchRegistrationTypeData = action.payload;
      state.fetchData.registrationTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRegistrationType.rejected, (state, action) => {
      state.fetchData.fetchRegistrationTypeData = action.error.message;
      state.fetchData.registrationTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRegistrationType.pending, (state) => {
      state.postData.registrationTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRegistrationType.fulfilled, (state, action) => {
      state.postData.postRegistrationTypeData = action.payload;
      state.postData.registrationTypeDataPostStatus = statusCodes.SUCCESS;
      // localStorage.setItem("registration data", JSON.stringify( action.payload));
    });
    builder.addCase(postRegistrationType.rejected, (state, action) => {
      state.postData.postRegistrationTypeData = action.error.message;
      state.postData.registrationTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});
export const { resetRegister } = registrationTypeSlice.actions;

// export const { resetLatestnewcompanyReducers } =
//   latestnewcompanyTypeSlice.actions;
export default registrationTypeSlice.reducer;
