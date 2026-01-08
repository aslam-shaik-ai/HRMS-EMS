import { useState } from "react";
import { applyLeave } from "../../api/leavesApi";

export default function ApplyLeaveForm({ onSuccess }) {
  const [form, setForm] = useState({
    leaveType: "SICK",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await applyLeave(form);
      onSuccess?.();
      setForm({ leaveType: "SICK", startDate: "", endDate: "", reason: "" });
    } catch (err) {
      alert("Failed to apply leave");
      console.error(err);
    }
  };

  return (
    <form onSubmit={submit} className="bg-slate-800 p-4 rounded-xl space-y-3">
      <h3 className="text-lg">Apply Leave</h3>

      <select className="input" value={form.leaveType} onChange={(e) => setForm({ ...form, leaveType: e.target.value })}>
        <option value="SICK">SICK</option>
        <option value="CASUAL">CASUAL</option>
        <option value="ANNUAL">ANNUAL</option>
      </select>

      <input type="date" className="input" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />

      <input type="date" className="input" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />

      <textarea placeholder="Reason" className="input" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />

      <button className="btn-primary">Apply Leave</button>
    </form>
  );
}
