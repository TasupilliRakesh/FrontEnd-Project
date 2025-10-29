import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchEveryUser = createAsyncThunk("getUser/fetch", async () => {
  try {
    const response = await axios.get(`${endpoints.getEveryUserEndpoint}`);
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

const initialState = {
  allUsers: {},
  allUsersFetchStatus: statusCodes.IDLE,
};

const getEveryUserSlice = createSlice({
  name: "getUser",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchEveryUser.pending, (state) => {
      state.allUsersFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchEveryUser.fulfilled, (state, action) => {
      state.allUsers = action.payload;
      state.allUsersFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchEveryUser.rejected, (state, action) => {
      state.allUsers = action.error.message;
      state.allUsersFetchStatus = statusCodes.ERROR;
    });
  },
});

export default getEveryUserSlice.reducer;
