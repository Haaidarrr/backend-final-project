const roleMiddleware = (role) => {
  return (req, res, next) => {
    if (req.session.user.role !== role) {
      return res.redirect('/catalog');
    }

    next();
  };
};

module.exports = roleMiddleware;