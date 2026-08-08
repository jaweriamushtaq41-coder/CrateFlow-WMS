import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { fetchUsers, createUser, updateUser, deleteUser } from '../../redux/users/userActions';
import {
  selectUsers,
  selectUsersLoading,
  selectUsersError,
} from '../../redux/users/userSelectors';
import UserTable from '../../components/users/UserTable';
import UserModal from '../../components/users/UserModal';
import DeleteUserModal from '../../components/users/DeleteUserModal';

const EMPTY = { name: '', email: '', role: 'User', status: 'Active' };

export default function Users() {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [confirmId, setConfirmId] = useState(null);

  // UI → dispatch(fetchUsers()) → userActions.js → userApi.js (Axios)
  // → backend → userSlice.js extraReducers → Redux store → useSelector() → UI
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  function openAdd() {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  }

  function openEdit(user) {
    setEditing(user);
    setForm({ name: user.name, email: user.email, role: user.role, status: user.status });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const action = editing
      ? updateUser({ id: editing.id, payload: form })
      : createUser(form);

    const result = await dispatch(action);
    if (!result.error) {
      toast.success(editing ? 'User updated' : 'User added');
      setModalOpen(false);
    }
  }

  async function handleDelete() {
    const result = await dispatch(deleteUser(confirmId));
    if (!result.error) toast.success('User deleted');
    setConfirmId(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-navy-900 dark:text-white">User Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Admin/User accounts — backed by Redux Toolkit + the live API.
          </p>
        </div>
      </div>

      <UserTable
        users={users}
        onAdd={openAdd}
        onEdit={openEdit}
        onDelete={(id) => setConfirmId(id)}
      />

      <UserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editing={editing}
        form={form}
        onChange={setForm}
        onSubmit={handleSubmit}
        loading={loading}
      />

      <DeleteUserModal
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
