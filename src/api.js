import axios from 'axios';

const BASE_URL = 'http://localhost:8080/auth'; // Replace with your backend URL

// ------------------- Auth APIs -------------------
export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, { email, password });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: 'Network error' };
  }
};

export const signupStudent = async (formData) => {
  try {
    const response = await axios.post(`${BASE_URL}/signup/student`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: 'Network error' };
  }
};

export const signupAlumni = async (formData) => {
  try {
    const response = await axios.post(`${BASE_URL}/signup/alumni`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: 'Network error' };
  }
};

export const verifyOtp = async (email, otp) => {
  try {
    const response = await axios.post(`${BASE_URL}/verify-otp`, null, {
      params: { email, otp },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : { message: 'Network error' };
  }
};