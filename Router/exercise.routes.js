const {Router} = require("express");
const { getAllExercise, getOneExercise, addExercise, updateExercise, deleteExercise } = require("../Controller/exercise.controller");



const exerciseRouter = Router()

exerciseRouter.get("/get_all_exercise", getAllExercise)
exerciseRouter.get("/get_one_exercise/:id", getOneExercise)
exerciseRouter.post("/add_exercise", addExercise)
exerciseRouter.put("/update_exercise/:id",  updateExercise)
exerciseRouter.delete("/delete_exercise/:id",deleteExercise)


module.exports = exerciseRouter