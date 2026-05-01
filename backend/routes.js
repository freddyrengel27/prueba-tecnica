import {Router} from "express";

import userController from "./user/userController.js";
import houseController from "./house/houseController.js";
import middleware from "./middleware/middleware.js";

const routes = Router();


routes.post("/auth/register", userController.register)
routes.post("/auth/login", userController.login)
routes.get("/users/me", middleware, userController.getUser)
routes.get("/users/:id", middleware, userController.getById)
routes.get("/users", middleware, userController.list)
routes.put("/users/:id", middleware, userController.update)
routes.delete("/users/:id", middleware, userController.remove)

routes.get("/houses", middleware, houseController.list)
routes.get("/houses/:id", middleware, houseController.getOne)
routes.post("/houses", middleware, houseController.create)
routes.put("/houses/:id", middleware, houseController.update)
routes.delete("/houses/:id", middleware, houseController.remove)

routes.get("/status", houseController.listStatus)

export default routes;