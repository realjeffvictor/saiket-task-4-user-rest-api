const {
  users,
  generateId,
  findUserById,
  findUserIndexById,
  isEmailTaken
} = require("../data/userStore");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const parsePositiveId = (rawId) => {
  if (!/^\d+$/.test(String(rawId))) return null;
  const parsed = Number(rawId);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

const validateName = (name) => {
  if (typeof name !== "string") return "Field 'name' must be a string.";
  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 80) {
    return "Field 'name' must be between 2 and 80 characters.";
  }
  return null;
};

const validateEmail = (email) => {
  if (typeof email !== "string") return "Field 'email' must be a string.";
  const normalized = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(normalized) || normalized.length > 120) {
    return "Field 'email' must be a valid email address.";
  }
  return null;
};

const validateAge = (age) => {
  if (typeof age !== "number" || !Number.isInteger(age)) {
    return "Field 'age' must be an integer.";
  }
  if (age < 1 || age > 120) {
    return "Field 'age' must be between 1 and 120.";
  }
  return null;
};

// GET /api/users
const getAllUsers = (req, res) => {
  const { email } = req.query;

  if (email) {
    const queryEmail = String(email).trim().toLowerCase();
    const filtered = users.filter((u) => u.email.toLowerCase() === queryEmail);
    return res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  }

  return res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
};

// GET /api/users/:id
const getUserById = (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID. Must be a positive integer."
    });
  }

  const user = findUserById(id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`
    });
  }

  return res.status(200).json({
    success: true,
    data: user
  });
};

// POST /api/users
const createUser = (req, res) => {
  const { name, email, age } = req.body || {};

  const nameError = validateName(name);
  if (nameError) {
    return res.status(400).json({ success: false, message: nameError });
  }

  const emailError = validateEmail(email);
  if (emailError) {
    return res.status(400).json({ success: false, message: emailError });
  }

  const ageError = validateAge(age);
  if (ageError) {
    return res.status(400).json({ success: false, message: ageError });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (isEmailTaken(normalizedEmail)) {
    return res.status(409).json({
      success: false,
      message: "A user with this email already exists."
    });
  }

  const timestamp = new Date().toISOString();
  const newUser = {
    id: generateId(),
    name: name.trim(),
    email: normalizedEmail,
    age,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    message: "User created successfully.",
    data: newUser
  });
};

// PUT /api/users/:id
const updateUser = (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID. Must be a positive integer."
    });
  }

  const user = findUserById(id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`
    });
  }

  const { name, email, age } = req.body || {};

  if (name !== undefined) {
    const nameError = validateName(name);
    if (nameError) {
      return res.status(400).json({ success: false, message: nameError });
    }
    user.name = name.trim();
  }

  if (email !== undefined) {
    const emailError = validateEmail(email);
    if (emailError) {
      return res.status(400).json({ success: false, message: emailError });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (isEmailTaken(normalizedEmail, id)) {
      return res.status(409).json({
        success: false,
        message: "Another user already uses this email."
      });
    }
    user.email = normalizedEmail;
  }

  if (age !== undefined) {
    const ageError = validateAge(age);
    if (ageError) {
      return res.status(400).json({ success: false, message: ageError });
    }
    user.age = age;
  }

  user.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "User updated successfully.",
    data: user
  });
};

// DELETE /api/users/:id
const deleteUser = (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID. Must be a positive integer."
    });
  }

  const index = findUserIndexById(id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`
    });
  }

  const [deletedUser] = users.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "User deleted successfully.",
    data: deletedUser
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
