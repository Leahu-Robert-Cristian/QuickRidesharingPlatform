import { create } from 'zustand';

const useRideStore = create((set) => ({
  currentRide: null, 
  setRide: (ride) => set({ currentRide: ride }),
  
  clearRide: () => set({ currentRide: null }),
}));

export default useRideStore;