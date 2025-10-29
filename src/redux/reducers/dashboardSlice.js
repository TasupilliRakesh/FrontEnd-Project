import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedDate: new Date().toISOString(),
  noOfDays: 7,
  didClickToday: false,
  timelineHeight: "100vh",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload.date;
      state.didClickToday = action.payload.didClickToday ? true : false;
    },
    setNoOfDays: (state, action) => {
      state.noOfDays = action.payload;
    },
    setTimelineHeight: (state, action) => {
      state.timelineHeight = action.payload;
    },
    setTimelineHeaderHeight: (state, action) => {
      state.timelineHeaderHeight = action.payload;
    },
  },
});
export const { setSelectedDate, setNoOfDays, setTimelineHeight } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
