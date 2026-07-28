const ConnectDB = require("./Config/dbConnect");
const UserRouter = require("./Routes/userRoutes");
const TodoRoutes = require("./Routes/todoRoutes");
const cors = require("cors");

const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const app = express();

dotenv.config({
    path:"./Config/.env"
});

ConnectDB();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(
  cors({
    origin: "https://todo-app-gma4.onrender.com/", // React/Vite frontend
    credentials: true,
  })
);


app.use("/api/users",UserRouter);
app.use("/api/todos",TodoRoutes);





const port = process.env.PORT;
app.listen(port,(e)=>{
    if(e){
        console.log(`Somthing Error`);
    }else{
        console.log(`Server is runing in this port ${port}`);
        console.log(`users : http://localhost:${port}/api/users`);
        console.log(`todos : http://localhost:${port}/api/todos`);
    }
})