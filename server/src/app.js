const air=require('./models');
const mongoose = require('mongoose');
const config = require('./config');
const express = require('express');
const path = require("path");


const sampleListings = require('./data');
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// async function seedDB() {
//     await config()
//     await air.insertMany(sampleListings);
//     console.log("Database seeded successfully!");
// }
// seedDB().then(() => {
//     mongoose.connection.close();
// }
// );
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../../client/src"));
app.use(express.static(path.join(__dirname, "../../client/public")));
app.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port}`);
});
app.get('/listings',async(req,res)=>{
    const data=await air.find();
    res.render("index", { data })
})
app.get('/listing/:listingtitle',async(req,res)=>{
    const title=req.params.listingtitle;
    const data1=await air.findOne({title:title});
    res.render("card", { data1 });
})
app.delete('/delete/:title',async(req,res)=>{
    const title=req.params.title;
    await air.deleteOne({title:title});
    res.send("Deleted Successfully");}
)
app.get('/edit/:title',async(req,res)=>{
    const title=req.params.title;
    const data=await air.findOne({title:title});
    res.render("edit",{data})
})
app.put('/editting/:title', async (req, res) => {

    const oldTitle = req.params.title;
    console.log("PUT ROUTE HIT!");
    console.log("Old Title:", oldTitle);


    await air.updateOne(
        { title: oldTitle },
        {
            $set: {
                title: req.body.title,
                image: req.body.image,
                location: req.body.location,
                country: req.body.country,
                price: req.body.price,
                description: req.body.description
            }
        }
    ).then(() => {
        console.log("Document updated successfully!");
    }).catch((err) => {
        console.error("Error updating document:", err);
    });

    res.send("Updated Successfully");
});
app.post('/newlisting', async (req, res) => {
    const newListing = {
        title: req.body.title,
        image: req.body.image,
        location: req.body.location,
        country: req.body.country,
        price: req.body.price,
        description: req.body.description
    };
    await air.insertOne(newListing);
    res.send("New listing added successfully!");
});
app.get('/host', (req, res) => {
    res.render('new_data');
});