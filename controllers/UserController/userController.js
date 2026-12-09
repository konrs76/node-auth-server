import {createUser} from "./methods/createUser.js"
import {deleteUser} from "./methods/deleteUser.js"
import {getAllUsers} from "./methods/getAllUsers.js"
import {getUserById} from "./methods/getUserById.js"
import {loginUser} from "../AuthController/loginUser.js"
import {updateUser} from "./methods/updateUser.js"

export class UserController {
  create = createUser;
  delete = deleteUser;
  getAllUsers = getAllUsers;
  getUserById = getUserById;
  login = loginUser;
  update = updateUser;
}