const mysql=require('mysql2');

const connection=mysql.createConnection({
    host:'localhost',
    port:3306,
    user:'root',
    password:"123456",
    database:"dbfeb4pm"
})

connection.connect((err,con)=>{
    if(err) throw err;
    console.log("DB connected successfully");
})

module.exports=connection;