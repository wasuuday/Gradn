const supabase = require('../config/supabaseClient');

exports.createJob = async (req, res) => {
  const { title, description, location, salary_range } = req.body;

  const { data: recruiter } = await supabase
    .from("recruiters")
    .select("id")
    .eq("user_id", req.user.id)
    .single();

  const { data, error } = await supabase.from("jobs").insert([
    {
      recruiter_id: recruiter.id,
      title,
      description,
      location,
      salary_range,
    },
  ]);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Job Created" });
};

exports.getAllJobs = async (req, res) => {
  const { data, error } = await supabase
    .from("jobs")
    .select(`
      id,
      title,
      description,
      location,
      salary_range,
      recruiters (
        id,
        company_name,
        recruiter_name,
        company_website
      )
    `);

  if (error)
    return res.status(400).json({ error: error.message });

  res.json(data);
};
