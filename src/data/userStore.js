// In-memory User store (seeded for testing CRUD operations)
const users = [
  {
    id: 1,
    name: "Amina Bello",
    email: "amina.bello@example.com",
    age: 26,
    createdAt: "2026-12-28T09:00:00.000Z",
    updatedAt: "2026-12-28T09:00:00.000Z"
  },
  {
    id: 2,
    name: "Chinedu Okafor",
    email: "chinedu.okafor@example.com",
    age: 31,
    createdAt: "2026-12-28T09:15:00.000Z",
    updatedAt: "2026-12-28T09:15:00.000Z"
  }
];

let nextId = users.length + 1;

const generateId = () => nextId++;

const findUserIndexById = (id) => users.findIndex((user) => user.id === id);

const findUserById = (id) => users.find((user) => user.id === id);

const isEmailTaken = (email, excludeId = null) => {
  const normalized = email.toLowerCase();
  return users.some(
    (user) => user.email.toLowerCase() === normalized && user.id !== excludeId
  );
};

module.exports = {
  users,
  generateId,
  findUserById,
  findUserIndexById,
  isEmailTaken
};
