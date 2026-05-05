import {Router} from "express";
import { createNewCourse } from "../Controllers/courseController.js";

const courseRouter = Router();

courseRouter.post("/", createNewCourse)

export default courseRouter;