require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ojps7gr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();

        const roommatesCollection = client.db('listingDB').collection('roommates');
        app.get('/roommates', async (req, res) => {
            const query = { availability: "available" };
            const options = {
                sort: { _id: -1 },
                limit: 6

            };

            const cursor = roommatesCollection.find(query, options);
            const result = await cursor.toArray();
            res.send(result)
        })

        app.get('/roommates/all', async (req, res) => {
            const result = await roommatesCollection.find().toArray();
            res.send(result)
        })

        app.get('/roommates/user', async (req, res) => {
            const userEmail = req.query.email;
            const query = { userEmail };

            const result = await roommatesCollection.find(query).toArray();
            console.log(result, 'result is');
            res.send(result)



        })

        app.get('/roommates/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await roommatesCollection.findOne(query);
            res.send(result)
        })




        app.post('/roommates', async (req, res) => {
            const newRoommate = req.body;
            const result = await roommatesCollection.insertOne(newRoommate);
            res.send(result)

        })

        app.put('/roommates/:id', async(req, res)=>{
            const id = req.params.id;
            const filter ={_id: new ObjectId(id)}
            const options ={ upsert : true};
            const updatedListing = req.body
            const updatedDoc ={
                $set: updatedListing
            }

            const result = await roommatesCollection.updateOne(filter, updatedDoc, options);
            res.send(result)
        })
        app.patch('/roommates/like/:id', async (req, res) => {
            const id = req.params.id;
            const { likeCount } = req.body;
            const result = await roommatesCollection.updateOne(
                { _id: new ObjectId(id) },
                { $set: { likeCount } }
            );
            res.send(result);
        });

        app.delete('/roommates/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result= await roommatesCollection.deleteOne(query);
            res.send(result);

        })















        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);





app.get('/', (req, res) => {
    res.send('Buddies are waiting');
})

app.listen(port, () => {
    console.log(`Buddies are running on port ${port}`);
})
