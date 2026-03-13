const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minLength: 3,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  isDisplayPicture: {
    type: Boolean,
    default: false,
  },
  displayPicture: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Users", UserSchema);
