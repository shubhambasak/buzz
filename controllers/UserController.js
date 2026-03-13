const bcrypt = require("bcrypt");
const User = require("../models/UserModel");

module.exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user)
      return res.json({ msg: "Incorrect username or password", status: false });
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword)
      return res.json({ msg: "Incorrect username or password", status: false });
    const { password: _, ...userWithoutPassword } = user.toObject();
    return res.json({ msg: "Login successful", status: true, user: userWithoutPassword });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

module.exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const checkUsername = await User.findOne({ username });
    if (checkUsername)
      return res.json({ msg: "Username already exists", status: false });
    const checkEmail = await User.findOne({ email });
    if (checkEmail)
      return res.json({ msg: "Email already exists, try logging in", status: false });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    const { password: _, ...userWithoutPassword } = user.toObject();
    return res.json({ status: true, user: userWithoutPassword });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

module.exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ _id: { $ne: req.params.id } }).select([
      "email",
      "username",
      "displayPicture",
      "_id",
    ]);
    return res.json(users);
  } catch (err) {
    console.error(err);
    next(err);
  }
};

module.exports.logOut = async (req, res, next) => {
  try {
    if (!req.params.id) return res.json({ msg: "User ID is required" });
    if (global.onlineUsers) global.onlineUsers.delete(req.params.id);
    return res.status(200).send();
  } catch (err) {
    console.error(err);
    next(err);
  }
};
