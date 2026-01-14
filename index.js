const express = require("express");
const app = express();
const homeRoutes = require("./routes/homeRoutes");

app.use(express.json());
app.use(express.static("public"));

app.use("/home", homeRoutes);

app.get("/", (req, res) => {
  res.send("Home Management Application is Running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
