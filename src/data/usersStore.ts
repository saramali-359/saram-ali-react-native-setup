export interface UserAccount {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  message: string;
}

const registeredUsers: UserAccount[] = [
  {
    fullName: 'Muhammad Saram Ali',
    phone: '03001234567',
    email: 'saram@umt.edu.pk',
    password: 'password123',
  },
];

export function registerAccount(newUser: UserAccount): AuthResult {
  const normalizedEmail = newUser.email.trim().toLowerCase();

  const exists = registeredUsers.some(
    user => user.email.trim().toLowerCase() === normalizedEmail,
  );

  if (exists) {
    return {
      ok: false,
      message: 'An account with this email already exists.',
    };
  }

  registeredUsers.push({
    ...newUser,
    fullName: newUser.fullName.trim(),
    phone: newUser.phone.trim(),
    email: normalizedEmail,
  });

  return {
    ok: true,
    message: `Account created for ${newUser.fullName.trim()}!`,
  };
}

export function verifyLogin(identifier: string, password: string): AuthResult {
  const cleanId = identifier.trim().toLowerCase();

  const matchedUser = registeredUsers.find(
    user =>
      user.email.trim().toLowerCase() === cleanId ||
      user.phone.trim() === identifier.trim(),
  );

  if (!matchedUser) {
    return {
      ok: false,
      message:
        'Account not found. Sign up first, or test with saram@umt.edu.pk / password123.',
    };
  }

  if (matchedUser.password !== password) {
    return {
      ok: false,
      message: 'Incorrect password. Please try again.',
    };
  }

  return {
    ok: true,
    message: `Welcome back, ${matchedUser.fullName}!`,
  };
}