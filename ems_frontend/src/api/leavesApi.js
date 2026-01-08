import api from "./axios";

/* Employee */
export const applyLeave = (payload) =>
  api.post("/leaves/apply", payload);

export const getMyLeaves = () =>
  api.get("/leaves/myleaves");

/* Admin */
export const getPendingLeaves = () =>
  api.get("/leaves/admin/pending");

export const approveLeave = (id) =>
  api.post(`/leaves/admin/approve/${id}`);

export const rejectLeave = (id) =>
  api.post(`/leaves/admin/reject/${id}`);

export const getAdminLeaveSummary = (month, year) =>
  api.get("/leaves/admin/summary", {
    params: { month, year },
  });
