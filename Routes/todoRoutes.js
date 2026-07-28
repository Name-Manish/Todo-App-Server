const express = require("express");

const router = express.Router();


const {

createTodo,
getTodos,
getTodoById,
updateTodo,
deleteTodo,
toggleTodo

} = require("../Controllers/todoControllers");


const authMiddleware = require("../Middleware/AuthMiddleware");



// Create Todo
router.post(
"/",
authMiddleware,
createTodo
);


// Get All Todo
router.get(
"/",
authMiddleware,
getTodos
);


// Single Todo
router.get(
"/:id",
authMiddleware,
getTodoById
);


// Update Todo
router.put(
"/:id",
authMiddleware,
updateTodo
);


// Delete Todo
router.delete(
"/:id",
authMiddleware,
deleteTodo
);


// Complete Toggle
router.patch(
"/toggle/:id",
authMiddleware,
toggleTodo
);



module.exports = router;