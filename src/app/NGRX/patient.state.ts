import { createFeature, createReducer, on } from '@ngrx/store';
import { createAction, props } from '@ngrx/store';

// Define actions
export const addPatient = createAction(
  '[Patient] Add Patient',
  props<{ patient: any }>()
);

// Define the state interface
export interface PatientState {
  patients: any[];
}

// Initial state
const initialState: PatientState = {
  patients: []
};

// Reducer
export const patientFeature = createFeature({
  name: 'patient',
  reducer: createReducer(
    initialState,
    on(addPatient, (state, { patient }) => ({
      ...state,
      patients: [...state.patients, patient]
    }))
  )
});
