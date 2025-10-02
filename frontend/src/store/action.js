import * as types from './types';

export const setSpecialityList = (payload) => ({
  type: types.SET_SPECIALITY_LIST,
  payload,
});

export const setDoctorList = (payload) => ({
  type: types.SET_DOCTOR_LIST,
  payload,
});

export const getDoctorSessions = (payload) => ({
  type: types.SET_DOCTOR_SESSIONS,
  payload,
});
