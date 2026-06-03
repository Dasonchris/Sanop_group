import bcrypt from 'bcryptjs';

const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@1234';
const passwordHash = bcrypt.hashSync(DEFAULT_ADMIN_PASSWORD, 10);

const adminUsers = [
  {
    id: 'admin-1',
    username: process.env.ADMIN_USERNAME || 'admin',
    email: process.env.ADMIN_EMAIL || 'admin@sanopgroup.com',
    role: 'superadmin',
    passwordHash,
  },
];

export function findUserByUsername(usernameOrEmail) {
  return adminUsers.find(
    (user) => user.username === usernameOrEmail || user.email === usernameOrEmail,
  );
}

export function getUserById(id) {
  return adminUsers.find((user) => user.id === id);
}
