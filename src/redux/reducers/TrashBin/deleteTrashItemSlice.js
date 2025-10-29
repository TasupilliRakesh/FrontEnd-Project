import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";

export const deleteTrashPermanent = createAsyncThunk(
  "trashItem/delete",
  async (deleteTrashJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      let finalEndpoint;
      switch (deleteTrashJSON.itemType) {
        case "reservation": {
          finalEndpoint = `${endpoints.deleteReservationTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "advance": {
          finalEndpoint = `${endpoints.deleteAdvanceTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "additionalService": {
          finalEndpoint = `${endpoints.deleteAdditionalServiceTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
        case "restaurantService": {
          finalEndpoint = `${endpoints.deleteRestaurantServiceTrashEndpoint}?id=${deleteTrashJSON.id}`;
          break;
        }
      }
      const response = await axios.delete(finalEndpoint, {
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

const initialState = {
  deleteTrashItemData: "",
  deleteTrashItemStatus: statusCodes.IDLE,
  deleteTrashItemError: "",
};

const deleteTrashItemSlice = createSlice({
  name: "trashItem",
  initialState,
  reducers: {
    resetDeleteTrashSlice: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(deleteTrashPermanent.pending, (state) => {
      state.deleteTrashItemStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteTrashPermanent.fulfilled, (state, action) => {
      state.deleteTrashItemData = action.payload;
      state.deleteTrashItemStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteTrashPermanent.rejected, (state, action) => {
      state.deleteTrashItemError = action.error.message;
      state.deleteTrashItemStatus = statusCodes.ERROR;
    });
  },
});

export const { resetDeleteTrashSlice } = deleteTrashItemSlice.actions;
export default deleteTrashItemSlice.reducer;
