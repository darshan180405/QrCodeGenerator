/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import express from "express";

import qr from "qr-image";

import fs from "fs";

import bodyParser from "body-parser";

import { dirname } from "path";

import { fileURLToPath } from "url";

const _dirname=dirname(fileURLToPath(import.meta.url))

const app=express();
app.use(express.static("public"));
const port=3000;

app.get("/",(req,res)=>{
    res.sendFile(_dirname+"/public/index.html");
})

app.use(bodyParser.urlencoded({extended:true}));

app.post("/login",(req,res)=>{
    console.log("POST /login received");
    var url=req.body.url;
     fs.writeFile("url.txt",url,(err)=>{
            if(err) throw err;
            console.log("file has been saved!");
            var qr_svg = qr.image(url);
            qr_svg.pipe(fs.createWriteStream("public/qr.png"));
            res.redirect("/");
            
        });
})

app.listen(port,()=>{
    console.log(`listining to port ${port}`);
});



        
    