import { useState, useMemo } from 'react';
import { UserPlus, Edit2, ShieldOff } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { initialUsersList } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { ROLES, formatDateTime } from '../../utils/formatters';

export default function UserManagementPage() {
  const { permissions } = useAuth();
  const [users, setUsers] = useState(initialUsersList);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: ROLES.ANALYST,
    status: 'Active',
    department: '',
  });

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === 'All' || u.role === roleFilter;
      return matchSearch && matchRole;
    });
  }, [users, search, roleFilter]);

  if (!permissions.canManageUsers) {
    return (
      <div className="rounded-xl border border-[#F05268]/30 bg-[#191F30] p-8 text-center">
        <ShieldOff className="mx-auto h-10 w-10 text-[#F05268]" />
        <h2 className="mt-3 text-lg font-bold text-white">Admin Access Required</h2>
        <p className="mt-1 text-sm text-[#9298AC]">
          User &amp; Role Management is restricted to the <strong>Admin</strong> role. Switch your
          demo role from the top-right profile menu to preview this module.
        </p>
      </div>
    );
  }

  const openAddModal = () => {
    setEditingUser(null);
    setForm({
      name: '',
      email: '',
      role: ROLES.ANALYST,
      status: 'Active',
      department: 'Cybersecurity Operations',
    });
    setModalOpen(true);
  };

  const openEditModal = (u) => {
    setEditingUser(u);
    setForm({
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      department: u.department,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...form } : u))
      );
    } else {
      setUsers((prev) => [
        {
          id: `USR-00${prev.length + 1}`,
          ...form,
          lastActive: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
    setModalOpen(false);
  };

  const columns = [
    {
      key: 'id',
      label: 'User ID',
      sortable: true,
      render: (r) => <span className="font-mono text-xs text-[#3988FF]">{r.id}</span>,
    },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (r) => (
        <span className="rounded bg-[#5538DB]/20 px-2 py-0.5 text-xs font-medium text-[#A799FF]">
          {r.role}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'lastActive',
      label: 'Last Active',
      render: (r) => <span className="font-mono text-xs text-[#9298AC]">{formatDateTime(r.lastActive)}</span>,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (r) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openEditModal(r);
          }}
          className="inline-flex items-center gap-1 rounded border border-white/10 px-2.5 py-1 text-xs text-white hover:border-[#3988FF]"
        >
          <Edit2 className="h-3 w-3" />
          Edit
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="User & Role Management"
        subtitle="Admin-only RBAC management for SOC analysts, responders, and platform administrators."
        actions={
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
          >
            <UserPlus className="h-4 w-4" />
            Add User
          </button>
        }
      />

      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search users by name or email..."
        filters={[
          {
            label: 'Role',
            value: roleFilter,
            onChange: setRoleFilter,
            options: [ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER],
          },
        ]}
      />

      <DataTable columns={columns} data={filtered} pageSize={8} />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingUser ? `Edit User • ${editingUser.id}` : 'Add New SOC User'}
        subtitle="Changes are stored in local demo state only"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-[#9298AC]">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#9298AC]">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-[#9298AC]">Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
              >
                <option value={ROLES.ADMIN}>{ROLES.ADMIN}</option>
                <option value={ROLES.ANALYST}>{ROLES.ANALYST}</option>
                <option value={ROLES.RESPONDER}>{ROLES.RESPONDER}</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#9298AC]">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#191F30] px-3 py-2 text-sm text-white focus:border-[#3988FF] focus:outline-none"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs text-[#9298AC] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#5538DB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6649EC]"
            >
              {editingUser ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
