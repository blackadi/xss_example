const express = require('express');
const cors = require('cors');
const sanitizeHtml = require('sanitize-html');


const app = express();

app.use(express.static('public'));
app.use(cors());

app.get('/', (req, res) => {
  if (req.query.srsearch.toLowerCase() === 't') {
    res.send({
      query: {
        search: [
          {
            snippet: `
              <img src="asdf" onerror="document.body.innerHTML = '<h1>HAHAHA, I control this app now!!!</h1>';"></img>
            `,
          },
        ],
      },
    });
  } else {
    res.send({
      query: {
        search: [
          {
            snippet: `No results found for '${req.query.srsearch}'. Try searching with a more popular keyword, for example: TV.`
          },
        ],
      },
    });
  }
});

app.get('/search', function(req, res) {
    var searchTerm = req.query.q;
    res.send('You searched for: ' + searchTerm);
});

app.get('/secureSearch', function(req, res) {
    const searchTerm = req.query.q;
    const sanitizedSearchTerm = sanitizeHtml(searchTerm);
    res.send('You searched for: ' + sanitizedSearchTerm);
});


app.listen(3001);
