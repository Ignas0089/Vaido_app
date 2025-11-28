const { parseProducts } = require('./server/scraper');
(async () => {
  const result = await parseProducts(['https://example.com']);
  console.log(result.length > 0 && result[0].name === 'Example Domain' ? 'PASS' : 'FAIL');
})();
