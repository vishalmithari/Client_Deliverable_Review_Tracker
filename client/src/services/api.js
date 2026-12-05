import axios from 'axios';
const http = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });
const unwrap = (p) => p.then((r) => r.data.data).catch((e) => { throw new Error(e.response?.data?.message || 'Cannot reach the server. Is the API running?'); });
export const getSubmissions = (params) => unwrap(http.get('/submissions', { params }));
export const createSubmission = (b) => unwrap(http.post('/submissions', b));
export const reviewSubmission = (id, b) => unwrap(http.patch(`/submissions/${id}/review`, b));
