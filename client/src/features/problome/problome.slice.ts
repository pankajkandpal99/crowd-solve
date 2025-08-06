/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ProblemFormValues } from "../../schema/problome.schema";
import { ProblemService } from "../../services/problome.service";

interface ProblemState {
  loading: boolean;
  error: string | null;
  created: boolean;
  problems: any[];
  currentProblem: any | null;
}

const initialState: ProblemState = {
  loading: false,
  error: null,
  created: false,
  problems: [],
  currentProblem: null,
};

export const createProblem = createAsyncThunk(
  "problem/create",
  async (problemData: ProblemFormValues, { rejectWithValue }) => {
    try {
      const response = await ProblemService.createProblem(problemData);
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to create problem");
    }
  }
);

export const fetchProblems = createAsyncThunk(
  "problem/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      return await ProblemService.getProblems();
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to fetch problems");
    }
  }
);

export const fetchProblemById = createAsyncThunk(
  "problem/fetchById",
  async (problomeId: string, { rejectWithValue }) => {
    try {
      return await ProblemService.getProblemById(problomeId);
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to fetch problem");
    }
  }
);

const problemSlice = createSlice({
  name: "problem",
  initialState,
  reducers: {
    resetProblemCreation: (state) => {
      state.created = false;
      state.error = null;
    },
    clearProblemError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createProblem.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.created = false;
      })
      .addCase(createProblem.fulfilled, (state) => {
        state.loading = false;
        state.created = true;
        state.error = null;
      })
      .addCase(createProblem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.created = false;
      })
      .addCase(fetchProblems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProblems.fulfilled, (state, action) => {
        state.loading = false;
        state.problems = action.payload;
      })
      .addCase(fetchProblems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProblemById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProblemById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProblem = action.payload;
      })
      .addCase(fetchProblemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetProblemCreation, clearProblemError } = problemSlice.actions;
export default problemSlice.reducer;
