const mockUser = (req, res, next) => {

  req.user = {
    role: "Viewer", 
  };

  next();
};

module.exports = mockUser;
