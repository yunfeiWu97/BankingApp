const express = require("express");
const app = express();

const PORT = process.env.PORT || 5090;

app.get("/", (req, res) => {
  res.send(
    '<!doctype html>' +
    '<html>' +
    '<head>' +
    '<meta charset="utf-8" />' +
    '<title>Welcome to the banking App</title>' +
    '</head>' +
    '<body style="font-family: Arial, sans-serif; padding: 24px;">' +
    '<h1>Welcome to the banking App</h1>' +
    '<p>This is a minimal dynamic app running on Node/Express.</p>' +
    '</body>' +
    '</html>'
  );
});

app.listen(PORT, () => {
  console.log("BankingApp running on port " + PORT);
});
