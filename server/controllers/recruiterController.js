const supabase = require('../config/supabaseClient');

exports.getMyJobs = async (req, res) => {
  const { data: recruiter } = await supabase
    .from("recruiters")
    .select("id")
    .eq("user_id", req.user.id)
    .single();

  const { data } = await supabase
    .from("jobs")
    .select("*")
    .eq("recruiter_id", recruiter.id);

  res.json(data);
};

exports.getApplicants = async (req, res) => {
  const { job_id } = req.params;

  const { data } = await supabase
    .from("applications")
    .select("*, students(full_name, college_name)")
    .eq("job_id", job_id);

  res.json(data);
};
