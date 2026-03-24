const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

  const token = req.headers.token;

  if (!token) {
    return res.json({ msg: "No token" });
  }

  try {

    const verify = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = verify.id;

    next();

  } catch (error) {
    res.json({ msg: "Invalid token" });
  }

};

module.exports = auth;