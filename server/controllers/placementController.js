const supabase = require('../config/supabaseClient');

exports.getCollegeStudents = async (req, res) => {
  const { data: placement } = await supabase
    .from("placement_cells")
    .select("college_name")
    .eq("user_id", req.user.id)
    .single();

  const { data } = await supabase
    .from("students")
    .select("*")
    .eq("college_name", placement.college_name);

  res.json(data);
};
