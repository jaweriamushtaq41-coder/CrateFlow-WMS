// Pure form UI — no Redux, no fetch calls. Parent (UserModal) owns the
// form state and handles submit, keeping this component reusable/testable.
export default function UserForm({ form, onChange, onSubmit, submitLabel, loading }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label-field">Full Name</label>
        <input
          required
          className="input-field"
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <label className="label-field">Email</label>
        <input
          required
          type="email"
          className="input-field"
          value={form.email}
          onChange={(e) => onChange({ ...form, email: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label-field">Role</label>
          <select
            className="input-field"
            value={form.role}
            onChange={(e) => onChange({ ...form, role: e.target.value })}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div>
          <label className="label-field">Status</label>
          <select
            className="input-field"
            value={form.status}
            onChange={(e) => onChange({ ...form, status: e.target.value })}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
