const Todo = require("../models/Todo");


// Create Todo
const createTodo = async (req, res) => {

  try {

    const { title, description } = req.body;


    if (!title) {
      return res.status(400).json({
        success:false,
        message:"Title is required"
      });
    }


    const todo = await Todo.create({

      user: req.user.id,
      title,
      description

    });


    res.status(201).json({

      success:true,
      message:"Todo created successfully",
      todo

    });


  } catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};




// Get All Todos
const getTodos = async(req,res)=>{

  try{

    const todos = await Todo.find({
      user:req.user.id
    }).sort({
      createdAt:-1
    });


    res.status(200).json({

      success:true,
      todos

    });


  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};





// Get Single Todo
const getTodoById = async(req,res)=>{

  try{


    const todo = await Todo.findOne({

      _id:req.params.id,
      user:req.user.id

    });


    if(!todo){

      return res.status(404).json({
        success:false,
        message:"Todo not found"
      });

    }



    res.status(200).json({

      success:true,
      todo

    });



  }catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};







// Update Todo
const updateTodo = async(req,res)=>{

  try{


    const todo = await Todo.findOneAndUpdate(

      {
        _id:req.params.id,
        user:req.user.id
      },

      req.body,

      {
        new:true
      }

    );


    if(!todo){

      return res.status(404).json({

        success:false,
        message:"Todo not found"

      });

    }



    res.status(200).json({

      success:true,
      message:"Todo updated",
      todo

    });



  }catch(error){

    res.status(500).json({

      success:false,
      message:error.message

    });

  }

};









// Delete Todo
const deleteTodo = async(req,res)=>{

  try{


    const todo = await Todo.findOneAndDelete({

      _id:req.params.id,
      user:req.user.id

    });



    if(!todo){

      return res.status(404).json({

        success:false,
        message:"Todo not found"

      });

    }



    res.status(200).json({

      success:true,
      message:"Todo deleted"

    });



  }catch(error){

    res.status(500).json({

      success:false,
      message:error.message

    });

  }

};









// Complete Toggle
const toggleTodo = async(req,res)=>{


  try{


    const todo = await Todo.findOne({

      _id:req.params.id,
      user:req.user.id

    });



    if(!todo){

      return res.status(404).json({

        success:false,
        message:"Todo not found"

      });

    }



    todo.completed = !todo.completed;

    await todo.save();



    res.status(200).json({

      success:true,
      todo

    });



  }catch(error){


    res.status(500).json({

      success:false,
      message:error.message

    });


  }


};




module.exports = {

  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  toggleTodo

};