const express = require('express');
const cors = require('cors'); 
const {MDX} = require('js-mdict');
const app = express();

app.use(cors());

const dict = new MDX('简明英汉字典增强版.mdx');

app.get('/lookup/:word', async (req, res) => {
  try {
    const definition = await dict.lookup(req.params.word);
    res.json({ word: req.params.word, definition });
  } catch (err) {
    res.status(404).json({ error: 'Word not found' });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));