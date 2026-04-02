const User = require('../models/user.model');

const getAllUsers = async () => {
  return User.find().select('-password').sort({ createdAt: -1 });
};

const getUserById = async (id) => {
  const user = await User.findById(id).select('-password');
  if (!user) throw { status: 404, message: 'User not found' };
  return user;
};

const updateUser = async (id, { name, role, status }) => {
  const user = await User.findByIdAndUpdate(
    id,
    {
      ...(name && { name }),
      ...(role && { role }),
      ...(status && { status }),
    },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) throw { status: 404, message: 'User not found' };
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw { status: 404, message: 'User not found' };
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };