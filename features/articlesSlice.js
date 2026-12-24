import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:3001/articles";

// 1. GET /articles — завантаження списку статей
export const fetchArticles = createAsyncThunk(
  "articles/fetchArticles",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Помилка сервера: HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || "Не вдалося завантажити статті");
    }
  },
);

// 2. POST /articles — додавання нової статті
export const addArticle = createAsyncThunk(
  "articles/addArticle",
  async (articleData, { rejectWithValue }) => {
    try {
      const payload = {
        id: crypto.randomUUID(),
        title: articleData.title.trim(),
        content: articleData.content.trim(),
        tags: articleData.tags,
        createdAt: new Date().toISOString(),
      };
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Помилка додавання: HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || "Не вдалося додати статтю");
    }
  },
);

// 3. PATCH /articles/:id — редагування існуючої статті
export const updateArticle = createAsyncThunk(
  "articles/updateArticle",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: updatedData.title.trim(),
          content: updatedData.content.trim(),
          tags: updatedData.tags,
        }),
      });
      if (!response.ok) {
        throw new Error(`Помилка оновлення: HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || "Не вдалося оновити статтю");
    }
  },
);

// 4. DELETE /articles/:id — видалення статті
export const deleteArticle = createAsyncThunk(
  "articles/deleteArticle",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`Помилка видалення: HTTP ${response.status}`);
      }
      return id;
    } catch (error) {
      return rejectWithValue(error.message || "Не вдалося видалити статтю");
    }
  },
);

const initialState = {
  items: [],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchArticles
      .addCase(fetchArticles.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = [...action.payload].reverse();
      })
      .addCase(fetchArticles.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // addArticle
      .addCase(addArticle.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addArticle.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(addArticle.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // updateArticle
      .addCase(updateArticle.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateArticle.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.items.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateArticle.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // deleteArticle
      .addCase(deleteArticle.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(deleteArticle.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = state.items.filter((a) => a.id !== action.payload);
      })
      .addCase(deleteArticle.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default articlesSlice.reducer;
