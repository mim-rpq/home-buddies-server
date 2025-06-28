const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());



app.get('/', (req, res)=>{
    res.send('Buddies are waiting');
})

app.listen(port,()=>{
    console.log(`Buddies are running on port ${port}`);
})