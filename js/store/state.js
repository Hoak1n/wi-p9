// js/state.js

// State
export const state = {
  currentPage: window.location.pathname,

  formData: {
    name: "",
    email: "",
    message: "",
  },

  reviews: [],
};

// Update state, future-proofing: as components expand, they can subscribe to state changes
export function setState(key, value) {
  state[key] = value;
}
