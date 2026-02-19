const supabase = require('../config/supabaseClient');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res) => {
  const { role, email, password, extraData } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    // 1️⃣ Create user
    const { data: user, error: userError } = await supabase
      .from("users")
      .insert([{ role, email, password: hashedPassword }])
      .select()
      .single();

    if (userError)
      return res.status(400).json({ error: userError.message });

    let profileError = null;

    // 2️⃣ Create role-specific profile
    if (role === "student") {
      const { error } = await supabase.from("students").insert([
        { user_id: user.id, ...extraData },
      ]);
      profileError = error;
    }

    if (role === "recruiter") {
      const { error } = await supabase.from("recruiters").insert([
        { user_id: user.id, ...extraData },
      ]);
      profileError = error;
    }

    if (role === "placement") {
      const { error } = await supabase.from("placement_cells").insert([
        { user_id: user.id, ...extraData },
      ]);
      profileError = error;
    }

    if (profileError)
      return res.status(400).json({ error: profileError.message });

    res.json({ message: "User Registered Successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const { data: user } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (!user) return res.status(400).json({ error: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch)
    return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, role: user.role });
};
