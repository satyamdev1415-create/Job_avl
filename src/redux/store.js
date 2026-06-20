import { configureStore }
from "@reduxjs/toolkit";

import savedJobsReducer
from "./savedJobsSlice";

export const store =
configureStore({

  reducer: {

    savedJobs:
      savedJobsReducer

  }

});