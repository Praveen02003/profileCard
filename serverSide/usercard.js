const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors())
var port = 8080;

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

var db;
var customers;

async function connectDB() {
    try {
        await client.connect();
        console.log("connected");

        db = client.db('localtest');
        customers = db.collection('customers');

    } catch (err) {
        console.error(err);
    }
}

connectDB();



app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/deleteParticularuser/:id', async (req, res) => {
    var id = req.params.id
    try {
        const data = await customers.deleteOne({ _id: new ObjectId(id) });
        return res.json({ message: "Deleted Successfully" });
    } catch (error) {
        return res.json({ message: error });
    }
});

app.get('/getParticularuser/:id', async (req, res) => {
    var id = req.params.id
    try {
        const data = await customers.findOne({ _id: new ObjectId(id) });
        return res.json({ message: data });
    } catch (error) {
        return res.json({ message: error });
    }
});

app.get('/getAllUsers', async (req, res) => {
    try {
        const data = await customers.find().toArray();
        return res.json({ message: data });
    } catch (error) {
        return res.json({ message: error });
    }
});

app.post('/updateUser', async (req, res) => {
    const data = req.body.data;
    try {
        console.log(data);
        
        var getData = await customers.findOne({ email: data.email })
        if (getData) {
            await customers.updateOne({_id:new ObjectId(data._id)},{$set:{
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                shift: data.shift,
                gender: data.gender,
                role: data.role,
                password: data.password,
                terms: data.terms
            }})
            console.log("updated");
            
            return res.json({ message: "User Updated Successfully" });
        }
        else {
            return res.json({ message: "No User Found" });
        }
    } catch (error) {
        return res.json({ message: error });
    }
});
app.post('/addUsers', async (req, res) => {
    const data = req.body.data;
    try {
        var getData = await customers.findOne({ email: data.email })
        console.log(getData);
        if (!getData) {
            await customers.insertOne({
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                shift: data.shift,
                gender: data.gender,
                role: data.role,
                password: data.password,
                terms: data.terms
            })
            return res.json({ message: "Signup Successfully" });
        }
        else {
            return res.json({ message: "Email Already Exists" });
        }
    } catch (error) {
        return res.json({ message: error });
    }
});
app.post('/addNewUser', async (req, res) => {
    const data = req.body.data;
    try {
        var getData = await customers.findOne({ email: data.email })
        // console.log(getData);
        if (!getData) {
            await customers.insertOne({
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                shift: data.shift,
                gender: data.gender,
                role: data.role,
                password: data.password,
                terms: data.terms
            })
            return res.json({ message: "New User Added Successfully" });
        }
        else {
            return res.json({ message: "User Already Exists" });
        }
    } catch (error) {
        return res.json({ message: error });
    }
});

app.post('/loginUser', async (req, res) => {
    const data = req.body.data;
    try {
        var getData = await customers.findOne({ email: data.email })
        // console.log(getData);
        if (getData) {
            if (getData.password === data.password) {
                return res.json({ message: "Login Successfully", data: getData });
            }
            else {
                return res.json({ message: "Password Mismatch" });
            }
        }
        else {
            return res.json({ message: "Invalid Credentials" });
        }
    } catch (error) {
        return res.json({ message: error });
    }
});

app.listen(port, () => {
    console.log(`server running at port ${port}`);
});