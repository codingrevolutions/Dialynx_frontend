const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

async function fetchAPI(endpoint, options = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // Dynamically load JWT token if available on client-side
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('dialynx_token');
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'API request failed');
    }

    return result;
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  // Cities
  getCities: () => fetchAPI('/cities'),
  getPopularCities: () => fetchAPI('/cities/popular'),
  getCityBySlug: (slug) => fetchAPI(`/cities/${slug}`),

  // Treatments
  getTreatments: (category = '') => fetchAPI(`/treatments${category ? `?category=${category}` : ''}`),
  getCategories: () => fetchAPI('/treatments/categories'),
  getTreatmentBySlug: (slug) => fetchAPI(`/treatments/${slug}`),

  // Doctors
  getDoctors: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.city) params.append('city', filters.city);
    if (filters.specialization) params.append('specialization', filters.specialization);
    if (filters.treatment) params.append('treatment', filters.treatment);
    return fetchAPI(`/doctors?${params.toString()}`);
  },
  getDoctorBySlug: (slug) => fetchAPI(`/doctors/${slug}`),

  // Appointments
  createAppointment: (data) => fetchAPI('/appointments', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getAppointmentById: (id) => fetchAPI(`/appointments/${id}`),
  getMyAppointments: () => fetchAPI('/appointments/my-appointments'),

  // Auth & User
  sendOtp: (phone) => fetchAPI('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  }),
  verifyOtp: (phone, code) => fetchAPI('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, code }),
  }),
  getCurrentUser: () => fetchAPI('/users/me'),
  updateCurrentUser: (data) => fetchAPI('/users/me', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),

  // Reviews
  getReviews: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.doctorId) params.append('doctorId', filters.doctorId);
    if (filters.treatmentId) params.append('treatmentId', filters.treatmentId);
    return fetchAPI(`/reviews?${params.toString()}`);
  },
  submitReview: (data) => fetchAPI('/reviews', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  // Blogs
  getBlogs: () => fetchAPI('/blogs'),
  getBlogBySlug: (slug) => fetchAPI(`/blogs/${slug}`),

  // Search
  search: (query, city = '') => {
    const params = new URLSearchParams({ q: query });
    if (city) params.append('city', city);
    return fetchAPI(`/search?${params.toString()}`);
  },
};




