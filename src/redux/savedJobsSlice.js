import { createSlice } from "@reduxjs/toolkit";

const savedJobsSlice = createSlice({
  name: "savedJobs",

  initialState: {
    jobs: []
  },

  reducers: {

    addJob: (state, action) => {
      state.jobs.push(action.payload);
    },

    removeJob: (state, action) => {
      state.jobs =
        state.jobs.filter(
          (job) =>
            job.id !== action.payload
        );
    }

  }
});

export const {
  addJob,
  removeJob
} = savedJobsSlice.actions;

export default savedJobsSlice.reducer;