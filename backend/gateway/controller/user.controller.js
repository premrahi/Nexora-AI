const getCurrentUser = (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (e) {
    return res.status(500).json({ message: "get current user error ,"(e) });
  }
};
 export default getCurrentUser ;
