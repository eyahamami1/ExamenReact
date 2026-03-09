import { create } from "zustand";

const usePropertyStore = create((set) => ({
  selectedProperty: null,

  setProperty: (property) =>
    set(() => ({ selectedProperty: property }))
}));

export default usePropertyStore;