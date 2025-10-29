import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

export const restoreFromTrash = createAsyncThunk(
  "trash/restore",
  async (deleteTrashJSON) => {
    try {
      const userData = getAuthData();
      let finalEndpoint;
      switch (deleteTrashJSON.itemType) {
        case "reservation": {
          finalEndpoint = `${endpoints.restoreReservationTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "advance": {
          finalEndpoint = `${endpoints.restoreAdvanceTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "additionalService": {
          finalEndpoint = `${endpoints.restoreAdditionalServiceTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "restaurantService": {
          finalEndpoint = `${endpoints.restoreRestaurantServiceTrashEndpoint}?restaurantAdditionId=${deleteTrashJSON.id}`;
          break;
        }
      }
      const response = await axios.post(
        finalEndpoint,
        {},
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
  restoreFromTrashData: "",
  restoreFromTrashStatus: statusCodes.IDLE,
  restoreFromTrashError: "",
};

const restoreFromTrashSlice = createSlice({
  name: "restoreFromTrash",
  initialState,
  reducers: {
    resetRestoreTrashSlice: () => initialState,
  },

  extraReducers: (builder) => {
    builder.addCase(restoreFromTrash.pending, (state) => {
      state.restoreFromTrashData = "";
      state.restoreFromTrashStatus = statusCodes.LOADING;
    });
    builder.addCase(restoreFromTrash.fulfilled, (state, action) => {
      state.restoreFromTrashData = action.payload;
      state.restoreFromTrashStatus = statusCodes.SUCCESS;
    });
    builder.addCase(restoreFromTrash.rejected, (state, action) => {
      state.restoreFromTrashError = action.error.message;
      state.restoreFromTrashStatus = statusCodes.ERROR;
    });
  },
});

export const { resetRestoreTrashSlice } = restoreFromTrashSlice.actions;
export default restoreFromTrashSlice.reducer;
