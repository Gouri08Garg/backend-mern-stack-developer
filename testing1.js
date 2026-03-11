// const buf = Buffer.from("hello node.js");
// console.log(buf);
// console.log(buf.toString());

// const buffer2 = Buffer.alloc(10);
// buffer2.write("Node.JS");
// console.log(buffer2.toString());


import fs from 'fs'

const readStream = fs.createReadStream("report.txt",{start:0, end: 30});
const writeStream = fs.createWriteStream("dummy.txt");
readStream.pipe(writeStream);

// const readData = fs.createReadStream("report.txt",{
//     encoding: "utf8",
//     highWaterMark: 16
// });

// readData.on("data",(chunk)=>{
//     console.log("chunk:", chunk);
// });

// readData.on("end", ()=>{
//     console.log("Successfully Finished.")
// });

