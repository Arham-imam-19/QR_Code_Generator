import express from "express";
import cors from "cors";
import qr from "qr-image";

const app = express();

app.use(cors());
app.use(express.json());

//To homepage
app.get("/",(req,res)=>{
    res.send("Qr code is running...");
});

//API to generate QR code
app.post("/generate",(req,res)=>{

    console.log("Request received:",req.body);

    //Receive URL from frontend
    const url =req.body.text;

    if(typeof url != "string" || !url.trim()){
        return res.status(400).send("PLease provide a URL or text");
    }

    //Generate QR image
    const qrImage=qr.image(url.trim(),{
        type:"png"
    });

    //Send image to frontend
    res.setHeader("Content-Type","image/png");

    qrImage.pipe(res);
});

//Start server
app.listen(3000,() =>{
    console.log("Server running at http://localhost:3000");
});