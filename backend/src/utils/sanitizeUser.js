export const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  bio: user.bio,
  studyHours: user.studyHours,
  streak: user.streak,
  totalSessionsCompleted: user.totalSessionsCompleted,
  lastActiveDate: user.lastActiveDate,
  badges: user.badges,
  createdAt: user.createdAt
});
