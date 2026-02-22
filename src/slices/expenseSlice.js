import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  expensesByMonth: {},
};

const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    createMonthIfNotExists: (state, action) => {
      const { monthKey } = action.payload;
      const existing = state.expensesByMonth[monthKey];

      if (existing && !Array.isArray(existing)) {
        state.expensesByMonth[monthKey] = [];
      }

      if (!state.expensesByMonth[monthKey]) {
        state.expensesByMonth[monthKey] = [];
      }
    },


    addCard: (state, action) => {
      const { monthKey, card } = action.payload;
      if (!state.expensesByMonth[monthKey]) {
        state.expensesByMonth[monthKey] = [];
      }

      if (!Array.isArray(state.expensesByMonth[monthKey])) {
        state.expensesByMonth[monthKey] = [];
      }

      state.expensesByMonth[monthKey].push({
        id: card.id,
        title: card.title,
        salary: card.salary,
        expenses: card.expenses || [],
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      });
    },


    updateCard: (state, action) => {
      const { monthKey, card } = action.payload;
      const cards = state.expensesByMonth[monthKey];
      if (!Array.isArray(cards)) return;
      const index = cards.findIndex(c => c.id === card.id);

      if (index !== -1) {
        cards[index] = {
         ...cards[index],
          ...card,
          lastUpdated: new Date().toISOString(),
        };
      }
    },

    deleteCard: (state, action) => {
      const { monthKey, cardId } =  action.payload;
      const cards = state.expensesByMonth[monthKey];
      if (!Array.isArray(cards)) return;
      state.expensesByMonth[monthKey] =
        cards.filter(c => c.id !== cardId);
    },

    addExpense: (state, action) => {
      const { monthKey, cardId, expense } = action.payload;
      const cards = state.expensesByMonth[monthKey];
      if (!Array.isArray(cards)) return;
      const card = cards.find(c => c.id === cardId);
      if (!card) return;
      card.expenses.push(expense);
    },

    deleteExpense: (state, action) => {
      const {
        monthKey,
        cardId,
        expenseId,
      } = action.payload;

      const cards = state.expensesByMonth[monthKey];

      if (!Array.isArray(cards)) return;
      const card = cards.find(c => c.id === cardId);

      if (!card) return;
      card.expenses = card.expenses.filter(e => e.id !== expenseId);
    },
  },
});

export const {
  createMonthIfNotExists,
  addCard,
  updateCard,
  deleteCard,
  addExpense,
  deleteExpense,
} = expenseSlice.actions;

export default expenseSlice.reducer;