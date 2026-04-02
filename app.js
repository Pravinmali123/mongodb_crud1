const express = require("express")
const app = express()
const mongoclient = require('mongodb').MongoClient
const obd = require('mongodb').ObjectId
const  client = new mongoclient('mongodb://localhost:27017/student')
client.connect()
.then(()=>{
   console.log("MongoDB Connected Success")
})
.catch((err)=>{
console.log(err);
})

const db = client.db("student")
const collection = db.collection('stduser')

app.get("/", async(req, res)=>{
   const data = await collection.find().toArray()
   res.render("index.ejs", {data, editdata:null})
})

app.get("/creatdata", async(req, res)=> {
   const data = req.query
   if(data.id != ""){
      collection.updateOne({_id: new obd(data.id)}, {$set: data})
   }else{
   await collection.insertOne(data)
   }
   res.redirect("/")
})

app.get("/deletedata/:id", (req, res)=>{
   const id = req.params.id
   collection.deleteOne({_id: new obd(id) })
   res.redirect("/")
})

app.get("/updata/:id", async(req, res)=>{
   const id = req.params.id
   const editdata = await collection. findOne({_id: new obd(id)})
    const data = await collection.find().toArray()
   res.render("index.ejs", {editdata, data})
})

app.get("/searchdata", async (req, res) => {
   const search = req.query.search;

   let filter = {};

   if ( search) {
      filter = {
         name: { $regex: search  },
         // city: { $regex: search }
      };
   }
   const data = await collection.find(filter).toArray();

   res.render("index.ejs", { data, editdata: null });
});

// app.get("/searchdata", async (req, res) => {
//    const search = req.query.search;

//    const allData = await collection.find().toArray();

//  const data = allData.filter(i => i.name == search);

//    res.render("index.ejs", { data, editdata: null });
// });

app.listen(3300)