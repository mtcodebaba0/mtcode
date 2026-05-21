import express from 'express';
import data from '../Indian Loan Database 1k Sample.json' assert { type: 'json' };

const app = express();

app.get('/api', (req, res) => {

  const { number } = req.query;

  const info = {
    owner: "@babamtcodee",
    support: "@babamtcodee",
    youtube: "https://youtube.com/@mtcode"
  };

  if (!number) {
    return res.json({
      status: false,
      message: "Number required",
      ...info
    });
  }

  const result = data.filter(
    item => item.MOB_NUMBER == number
  );

  if (result.length > 0) {
    return res.json({
      status: true,
      result,
      ...info
    });
  }

  return res.json({
    status: false,
    message: "Data not found",
    ...info
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
