const express = require('express')
const app = express()
const port = 3005
const db = require('./models')
const coachRouter = require('./route/coach');

app.use(express.json())
app.use("/api/coach",coachRouter);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

db.sequelize.sync().then(()=>{
})

app.listen(port, () => {
  console.log(`Server is listening at port http://localhost:${port}`)
})
