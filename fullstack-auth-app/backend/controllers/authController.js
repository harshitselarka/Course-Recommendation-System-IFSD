import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';

export async function signup(req, res) {
  try {
    const { name, email, password, interests = [], level = 'beginner' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, email and password' });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already in use' });
    }
    const user = await User.create({ name, email, password, interests, level });
    const token = generateToken(user._id);
    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        interests: user.interests,
        level: user.level
      }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const match = await user.comparePassword(password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = generateToken(user._id);
    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        interests: user.interests,
        level: user.level
      }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
}

// Example protected endpoint that returns "recommended courses"
export async function getRecommendations(req, res) {
  // Simple mock recommendations based on user interests and level
  const { interests = [], level = 'beginner', name } = req.user || {};
  const catalog = [
    { id: 'c1', title: 'Intro to Programming', tags: ['programming', 'basics'], level: 'beginner' },
    { id: 'c2', title: 'Data Structures', tags: ['programming', 'cs'], level: 'intermediate' },
    { id: 'c3', title: 'Machine Learning 101', tags: ['ml', 'ai'], level: 'beginner' },
    { id: 'c4', title: 'Deep Learning Advanced', tags: ['ml', 'ai'], level: 'advanced' },
    { id: 'c5', title: 'Web Dev with React', tags: ['web', 'react'], level: 'intermediate' }
  ];
  const matched = catalog.filter((c) => {
    const levelOk = c.level === level || (level === 'intermediate' && c.level === 'beginner') || (level === 'advanced');
    const interestOk = interests.length === 0 || c.tags.some((t) => interests.includes(t));
    return levelOk && interestOk;
  });
  return res.json({
    user: { name, level, interests },
    recommendations: matched
  });
}


