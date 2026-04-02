const express = require('express')
const app = express()
const mongodbclient = require("mongodb").MongoClient
const client = new mongodbclient('mongodb://localhost:27017/student')
client.connect()
.then(()=>{
   console.log("mongo success");
   
})
.catch((err)=>{
console.log(err);

})
const db = client.db("student")
const collection = client.collection("stduser")

app.get("/", async(req, res)=>{
const data = await collection.find().toArray()
res.render("index.ejs", {data})
})

app.get("/creatdata", (req,res)=>{
   const data = req.query
   if(data._id != ""){
      collection.updateOne()
   }
   else{
      collection.insertOne(data)
   }
   res.redirect("/")
})



app.get("/searchdata", async (req, res) => {
   const search = req.query.search;

   const allData = await collection.find().toArray();

 const data = allData.filter(i => i.name == search);

   res.render("index.ejs", { data, editdata: null });
});