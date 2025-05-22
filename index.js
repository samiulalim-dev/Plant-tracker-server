const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.fe99gj2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const database = client.db("plantsDB");
    const collection = database.collection("plants");

    app.get("/plants", async (req, res) => {
      const careLevel = req.query.careLevel;
      // console.log(careLevel);

      let query = {};
      if (careLevel) {
        query.careLevel = careLevel;
      }
      const cursor = collection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });
    app.get("/plants/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await collection.findOne(query);
      res.send(result);
    });
    app.get("/latest", async (req, res) => {
      const result = await collection
        .find()
        .sort({ _id: -1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    app.get("/email/:email", async (req, res) => {
      const email = req.params.email;

      const filter = { email: email };
      const result = await collection.find(filter).toArray();
      res.send(result);
    });

    // app.get("/plants", async (req, res) => {
    //   // let query = {};
    //   // if (careLevel) {
    //   //   query.careLevel = careLevel;
    //   // }
    //   // const result = await collection.find(query).toArray();
    //   // res.send(result);
    // });

    app.post("/plants", async (req, res) => {
      const addedPlants = req.body;
      // console.log(addedPlants);
      const result = await collection.insertOne(addedPlants);
      res.send(result);
    });

    app.put("/plants/:id", async (req, res) => {
      const id = req.params.id;
      const plant = req.body;
      const filter = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: plant,
      };
      const result = await collection.updateOne(filter, updateDoc);
      res.send(result);
    });

    app.delete("/plants/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await collection.deleteOne(query);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log(
    //   "Pinged your deployment. You successfully connected to MongoDB!"
    // );
  } finally {
  }
}
run().catch(console.dir);
app.get("/", (req, res) => {
  res.send("this is plant care server home page");
});

app.listen(port, () => {
  console.log(`plant care app listening on port ${port}`);
});
