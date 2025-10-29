import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchCheckinupdatebybookingidType = createAsyncThunk(
  "checkinupdatebybookingid/updatebybookingidget",
  async (checkinupdatebybookingid) => {
    try {
      const response = await axios.get(
        `${endpoints.updatecheckinbybookingidget}/${checkinupdatebybookingid}`
      );
      return response.data;
      //   || { data: [] };
      //   response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchcheckinupdatebybookingidTypeData: [],
    // { data: [] },
    // [],
    checkinupdtaebybookingidTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const checkinupdatebybookingidTypeSlice = createSlice({
  name: "checkinupdatebybookingidType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCheckinupdatebybookingidType.pending, (state) => {
      state.fetchData.checkinupdtaebybookingidTypeDataFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(
      fetchCheckinupdatebybookingidType.fulfilled,
      (state, action) => {
        state.fetchData.fetchcheckinupdatebybookingidTypeData = action.payload;
        state.fetchData.checkinupdtaebybookingidTypeDataFetchStatus =
          statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      fetchCheckinupdatebybookingidType.rejected,
      (state, action) => {
        state.fetchData.fetchcheckinupdatebybookingidTypeData =
          action.error.message;
        //   { data: [] };
        //   action.error.message;
        state.fetchData.checkinupdtaebybookingidTypeDataFetchStatus =
          statusCodes.ERROR;
      }
    );
  },
});

export default checkinupdatebybookingidTypeSlice.reducer;
