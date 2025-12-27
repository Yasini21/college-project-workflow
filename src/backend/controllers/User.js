export const loginUser = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const user = await User.findOne({ email, role });

    if (!user) return res.status(404).send("User not found");
    if (user.password !== password)
      return res.status(401).send("Incorrect password");

    // ✅ Send full user data (important!)
    res.json({
      message: "Success",
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).send("Server error");
  }
};
