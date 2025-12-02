import React, { useState } from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import './UserInfo.css';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';

// Import 3 user images
import user1 from '../../assets/user1.jpeg';
import user2 from '../../assets/user2.jpeg';
import user3 from '../../assets/user3.jpeg';

// Modal style
const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#2e3b4e',
  border: '3px solid #1e2a38',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  color: '#C72F48',
};

// Dummy users with images added
const dummyUsers = [
  { id: 1, name: 'Meesam Abbas', email: 'meesamabbas924@gmail.com', role: 'admin', image: user1 },
  { id: 2, name: 'Muhammad Jawad', email: 'muhammadjawad9440@gmail.com', role: 'operator', image: user2 },
  { id: 3, name: 'Gulsher Khan', email: 'gulsher.kh4n@gmail.com', role: 'observer', image: user3 },
];

const UserInfo = () => {
  const [open, setOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [users, setUsers] = useState(dummyUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'admin' });
  const [searchQuery, setSearchQuery] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateOpen = () => setCreateOpen(true);
  const handleCreateClose = () => setCreateOpen(false);

  const handleOpen = (user) => {
    setSelectedUser(user);
    setFormData({ ...user, password: '' });
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  const handleUpdate = (e) => {
    e.preventDefault();
    setUsers(users.map((u) => (u.id === selectedUser.id ? { ...formData, id: u.id } : u)));
    handleClose();
    alert('User updated successfully!');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter((u) => u.id !== selectedUser.id));
      handleClose();
      alert('User deleted successfully!');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = { ...formData, id: users.length + 1 };
    setUsers([...users, newUser]);
    handleCreateClose();
    alert('User created successfully!');
  };

  return (
    <div className="main">
      <div className="Side"><Sidebar /></div>
      <div style={{ padding: '95px 0 0', margin: '0 5vw' }}>

        {/* Search + Create */}
        <div className="flex items-center justify-between mb-4">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
          <button
            className="bg-[#C72F48] text-white px-4 py-2 rounded hover:bg-[#a12237] transition"
            onClick={handleCreateOpen}
          >
            Create New User
          </button>
        </div>

        {/* User List */}
        <div>
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="user-item p-4 border-b border-gray-700 cursor-pointer flex items-center user-info-card"
              onClick={() => handleOpen(user)}
            >
              <img
                src={user.image}
                alt={user.name}
                className="w-16 h-16 rounded-full mr-6 object-cover"
              />
              <div>
                <p className="text-lg font-semibold">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
                <p className="text-sm text-gray-300 mt-1">Role: {user.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Create Modal */}
        <Modal open={createOpen} onClose={handleCreateClose}>
          <Box sx={modalStyle}>
            <Typography variant="h6" className="text-[#C72F48] font-semibold mb-2 text-2xl">
              Create New User
            </Typography>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" required />
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" required />
              <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" />
              <select name="role" value={formData.role} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded">
                <option value="admin">Admin</option>
                <option value="operator">Operator</option>
                <option value="observer">Observer</option>
              </select>
              <div className="flex justify-between">
                <button type="submit" className="bg-[#C72F48] text-white px-4 py-2 rounded">Create User</button>
                <button type="button" onClick={handleCreateClose} className="bg-gray-600 text-white px-4 py-2 rounded">Cancel</button>
              </div>
            </form>
          </Box>
        </Modal>

        {/* Edit Modal */}
        <Modal open={open} onClose={handleClose}>
          <Box sx={modalStyle}>
            <Typography variant="h6" className="text-[#C72F48] font-semibold mb-2 text-2xl">
              Edit User
            </Typography>
            <form onSubmit={handleUpdate}>
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" required />
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" required />
              <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded" />
              <select name="role" value={formData.role} onChange={handleInputChange} className="w-full px-3 py-2 mb-3 border rounded">
                <option value="admin">Admin</option>
                <option value="operator">Operator</option>
                <option value="observer">Observer</option>
              </select>
              <div className="flex justify-between">
                <button type="submit" className="bg-[#C72F48] text-white px-4 py-2 rounded">Save Changes</button>
                <button type="button" onClick={handleDelete} className="bg-red-600 text-white px-4 py-2 rounded">Delete User</button>
              </div>
            </form>
          </Box>
        </Modal>

      </div>
      <Footer />
    </div>
  );
};

export default UserInfo;