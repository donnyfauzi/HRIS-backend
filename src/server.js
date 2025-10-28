const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`HR Biodata API running on port ${PORT}`);
});
