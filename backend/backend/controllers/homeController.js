const Home = require("../models/Home");

exports.addHome = async (req, res) => {
  const home = new Home(req.body);
  await home.save();
  res.json(home);
};

exports.getHomes = async (req, res) => {
  const homes = await Home.find();
  res.json(homes);
};
