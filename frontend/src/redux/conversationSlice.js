import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
  name: "conversation",
  initialState: { conversations: [], selectedConversation: null },
  reducers: {
    setConversation: (state, action) => {
      state.conversations = action.payload;
    },
    addConversation: (state, action) => {
      state.conversations.unshift(action.payload);
    },
    setSelectedConversation: (state, action) => {
      state.selectedConversation = action.payload;
    },
    setConversationTitle: (state, action) => {
      const { id, title } = action.payload;

      state.conversations = state.conversations.map((conv) =>
        conv._id === id ? { ...conv, title } : conv,
      );

      if (state.selectedConversation?._id === id) {
        state.selectedConversation = {
          ...state.selectedConversation,
          title,
        };
      }
    },
  },
});

export const {
  setConversation,
  addConversation,
  setSelectedConversation,
  setConversationTitle,
} = conversationSlice.actions;
export default conversationSlice.reducer;
