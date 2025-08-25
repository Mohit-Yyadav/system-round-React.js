import { createSlice, createAsyncThunk, current } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return await response.json();
});

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    allPosts: [],
    currentPage: 1,
    loading: true,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    removePost: (state, action) => {
        const removeId = action.payload;
        const index = state.allPosts.findIndex(post => post.id === removeId);
        if (index !== -1) {
            state.allPosts.splice(index, 1);
        }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchPosts.fulfilled,(state, action)=>{
        state.allPosts = action.payload;
        state.loading = false;
    });
  },
});

export const { setPage, removePost } = postsSlice.actions;

export default postsSlice.reducer;
