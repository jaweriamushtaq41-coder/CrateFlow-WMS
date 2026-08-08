import { Pencil, Trash2 } from 'lucide-react';
import DataTable from '../DataTable';
import StatusBadge from '../StatusBadge';

// Reuses the app's existing DataTable (search, pagination, CSV export,
// "Add" button) so Users looks and behaves like Products/Suppliers/etc.
export default function UserTable({ users, onAdd, onEdit, onDelete }) {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
      key: 'createdAt',
      label: 'Created',
      render: (r) => (r.createdAt ? new Date(r.createdAt).toLocaleDateString() : '—'),
    },
    {
      key: 'actions',
      label: 'Actions',
      csv: () => '',
      render: (row) => (
        <div className="flex gap-1.5">
          <button onClick={() => onEdit(row)} className="rounded-lg p-1.5 text-navy-500 hover:bg-slate-100 dark:hover:bg-navy-700">
            <Pencil size={15} />
          </button>
          <button onClick={() => onDelete(row.id)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      searchKeys={['name', 'email', 'role']}
      onAdd={onAdd}
      addLabel="Add User"
      exportName="users"
      emptyMessage="No users found."
    />
  );
}
