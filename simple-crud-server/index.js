const express = require ('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app =express();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// user: simpleDBuser
// pass: L8dJt4zuQd136xi7


const uri = "mongodb+srv://simpleDBuser:L8dJt4zuQd136xi7@cluster0.o1uqrsp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {    
    await client.connect();   

    const database = client.db('usersdb');
    const usersCollection = database.collection('users')

    app.get('/users', async(req,res) =>{
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    app.get('/users/:id', async(req,res) => {    
    const id = req.params.id;
    const query= {_id: new ObjectId(id)}
    const result = await usersCollection.findOne(query);
    res.send(result);    
  })

    app.post('/users', async(req,res) =>{
  // console.log('data in the server', req.body);
  const newUser = req.body;
  const result = await usersCollection.insertOne(newUser);
  res.send(result);
})

  app.put('/users/:id', async(req,res) => {    
    const id = req.params.id;
    const filter = {_id : new ObjectId(id)}  
    const user =req.body;

    const updatedDoc = {
      $set:{
        name:user.name,
        email:user.email
      }
    }
    const options = {upsert: true};
    console.log(user)
    const result = await usersCollection.updateOne(filter,updatedDoc,options)
    res.send(result)
    
  })

  app.delete('/users/:id', async(req,res) => {    
    const id = req.params.id;
    const query= {_id: new ObjectId(id)}
    const result = await usersCollection.deleteOne(query);
    res.send(result);
    console.log('after delete', id)
  })
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {    
    // await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req,res) =>{
  res.send('simple crud server running')
})

app.listen(port,() =>{
  console.log(`Simple crud running on, ${port}`)
})