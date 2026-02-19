const supabase = require('../config/supabaseClient');

exports.getProfile = async (req, res) => {
  const { data } = await supabase
    .from("students")
    .select("*")
    .eq("user_id", req.user.id)
    .single();

  res.json(data);
};

exports.applyJob = async (req, res) => {
  const { job_id } = req.body;

  const { data: student } = await supabase
    .from("students")
    .select("id")
    .eq("user_id", req.user.id)
    .single();

  const { error } = await supabase.from("applications").insert([
    {
      job_id,
      student_id: student.id,
    },
  ]);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Applied Successfully" });
};
