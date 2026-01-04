const express = require("express");
const { v4: uuidv4 } = require("uuid");
const mysql = require("mysql2");
const app = express();
const nodemailer = require("nodemailer");
const multer = require("multer");
const path = require("path");
app.use(express.json());
// app.use(express.static({extended:true}));
const cors = require("cors");
app.use(cors());
const port = 7100;

const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123',
    database: 'reactsql'
});
conn.connect(() => { console.log("Database connected") });
app.use("/public",express.static("public"));

const storage = multer.diskStorage({
    destination:path.join(__dirname,'./public'),
    filename:function (req,file,callback){
        callback(null,Date.now()+path.extname(file.originalname));
    }
});

app.listen(port, () => { console.log(`Server is running on http://localhost:${port}`) });
app.get("/", (req, res) => { res.send("Home root") });
app.post("/api/insert", (req, res) => {
    let id = uuidv4();
    let { name, mobile, email, password } = req.body;

    const q = 'INSERT INTO USER (ID, NAME, EMAIL, MOBILE, PASSWORD) VALUES (?, ?, ?, ?, ?)';
    conn.query(q, [id, name, email, mobile, password], (err, result) => {
        if (err) {
            console.error("Error inserting data:", err);
            return res.status(500).json({ error: "Failed to insert data" });
        }
        res.status(200).json({ message: "Data inserted successfully", id });
    });
});
app.post("/api/verify", (req, res) => {
    const { email, password } = req.body;
    const q = `SELECT * FROM USER WHERE EMAIL = ? AND PASSWORD = ?`;

    conn.query(q, [email, password], (err, result) => {
        if (result.length > 0) {
            return res.status(200).json(result);
        } else {
            return res.status(401).json({ msg: "Wrong email or password" });
        }
    });
});

app.post("/api/forgetpassword", (req, res) => {
  const { email } = req.body;
  const q = `SELECT * FROM USER WHERE EMAIL = ?`;

  conn.query(q, [email], (err, result) => {
    console.log(result[0]);
    const Smtp = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          auth: {
            user: "mycity01012024@gmail.com",
            pass: "sywnhxhhcezzlmvj",
          },
        });
  
        const message = {
          from: "ITM SLS    ",
          to: email,
          subject: "Account Password",
          html: `<p>Hello ${email},</p>
          <p>The password of your account is <br><h2>${result[0].PASSWORD}</h2></p>
          <p>Please do not share this email to anyone for your account security purposes.</p>
          <i>If you have any questions or concerns, please contact our support team.</i>
          <p>Thank you!</p>`,
        };
  
        Smtp.sendMail(message, (err, info) => {
          if (err) {
            console.log(err);
          } else {
            res.send("Email Sent to your registered Email Id",result[0]);
          }
        });
    
    // if (err) {
    //   console.error("Database error:", err);
    //   return res.status(500).json({ msg: "Internal Server Error" });
    // }

    // if (result.length > 0) {
    //   // ✅ User found
    //   res.status(200).json(result);
    // } else {
    //   // ❌ User not found
    //   res.status(200).json([]); // or: res.status(404).json({ msg: "No user found" });
    // }
  });
});
// app.post("/api/adddestination",(req,res)=>{
//     let {name,city,price,description,image} = req.body;
//     let id = uuidv4();
//     let q = `INSERT INTO DESTINATION(ID,NAME,CITY,PRICE,DESCRIPTION,IMAGE) VALUES (?,?,?,?,?,?)`; 
//     try{
//         conn.query(q,[id,name,city,price,description,image],(err,result)=>{
//             console.log("Data Added");
//         })
//     }catch{
//         console.log("Error while adding Data");
//         res.send({msg:"Error while adding Data"});
//     };
// });
app.post("/api/adddestination", (req, res) => {
    let { name, city, price, description, image } = req.body;
    let id = uuidv4();
    let q = `INSERT INTO DESTINATION(ID,NAME,CITY,PRICE,DESCRIPTION,IMAGE) VALUES (?,?,?,?,?,?)`;
    conn.query(q, [id, name, city, price, description, image], (err, result) => {
        if (err) {
            console.error("Error while adding data:", err);
            return res.json({ msg: "Error while adding data" });
        }
        console.log("Data Added");
        res.json({ msg: null });
    });
});
app.post("/api/checkemail",(req,res)=>{
    let {email} = req.body;
    let q = `select * from USER where email = ?`;
    conn.query(q,[email],(err,result)=>{
        if(result.length>0){
            res.json({msg:"Email Already Exist"});
        }
        else{
            res.json({msg:"Success"});
        };
    });
});
app.get("/api/showall",(req,res)=>{
    const q = 'select * from DESTINATION';
    conn.query(q,(err,result)=>{
        // console.log(result);
        res.send(result);
    });
});
app.post("/api/savebooking",(req,res)=>{
    let {destid,price,name} = req.body;
    let id = uuidv4();
    let date = new Date();
    let q = 'insert into BOOK (BID,DESTID,PRICE,BOOKDATE) VALUES (?,?,?,?)';
    conn.query(q,[id,destid,price,date],(err,result)=>{
        if(!result){
            res.json({msg1:"Error"});
        }
        else{
            res.json({msg2:"Successfully Recorded"});
            const Smtp = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 587,
          secure: false,
          auth: {
            user: "mycity01012024@gmail.com",
            pass: "sywnhxhhcezzlmvj",
          },
        });
  
        const message = {
          from: "ITM SLS    ",
          to: email,
          subject: "Booking Successful",
          html: `<p>Hello ${name},</p>
          <p>Your Booking is succesfully Confirmed<h2>${name}</h2></p>
          <p>Please do not share this email to anyone for your account security purposes.</p>
          <i>If you have any questions or concerns, please contact our support team.</i>
          <p>Thank you!</p>`,
        };
  
        Smtp.sendMail(message, (err, info) => {
          if (err) {
            console.log(err);
          } else {
            res.send({msg3:"Email Sent to your registered Email Id"});
          }
        });
        };
    });
});