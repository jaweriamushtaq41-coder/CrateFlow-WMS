import Modal from '../Modal';
import UserForm from './UserForm';

// Wraps the shared Modal + UserForm, matching how Products.jsx uses
// Modal for its add/edit form.
export default function UserModal({ open, onClose, editing, form, onChange, onSubmit, loading }) {
  return (
    <Modal open={open} onClose={onClose} title={editing ? 'Edit User' : 'Add User'} size="md">
      <UserForm
        form={form}
        onChange={onChange}
        onSubmit={onSubmit}
        submitLabel={editing ? 'Save Changes' : 'Add User'}
        loading={loading}
      />
    </Modal>
  );
}
