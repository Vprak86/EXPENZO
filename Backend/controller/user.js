const User = require("../Model/user");

async function handleSigninUser(req, res) {
  try {
    const { Name, email, userName, password } = req.body;

    const user = await User.findOne({ userName });
    if (user) {
      return res.status(400).json({ message: `${userName} already exists` });
    }

    const result = await User.create({
      Name,
      email,
      userName,
      password,
    });

    return res.status(200).json({
      message: "Signup successful",
      user: result,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handleLoginUser(req, res) {
  const { userName, password } = req.body;

  const user = await User.findOne({ userName });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isPasswordValid = user.password === password;
  if (!isPasswordValid)
    return res.status(400).json({ error: "Invalid password" });

  return res.status(200).json({
    message: "Login successful",
    // token,
  });
}

module.exports = {
  handleSigninUser,
  handleLoginUser,
};
