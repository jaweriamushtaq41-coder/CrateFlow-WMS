import ConfirmDialog from '../ConfirmDialog';

// Thin wrapper around the shared ConfirmDialog, named per the assignment's
// required component list.
export default function DeleteUserModal({ open, onClose, onConfirm }) {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Delete user"
      message="This will permanently remove the user account. This action cannot be undone."
    />
  );
}
