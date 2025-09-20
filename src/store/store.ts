
import CounterSlice  from '@/reducers/todoSlice';
import { configureStore } from '@reduxjs/toolkit';
 

export const store = configureStore({
  reducer: {
    counter: CounterSlice
   
  },
});