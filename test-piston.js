const axios = require('axios');

axios.get('https://ce.judge0.com/submissions/d63f697d-1698-4ea6-af26-4d8fe1b7a2e1?base64_encoded=false')
.then(res => {
  console.log(res.data);
}).catch(err => {
  console.error(err.response ? err.response.data : err.message);
});
