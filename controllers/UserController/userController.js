import {createUser} from "./methods/createUser"
import {deleteUser} from "./methods/deleteUser"
import {getAllUsers} from "./methods/getAllUsers"
import {getUserById} from "./methods/getUserById"
import {loginUser} from "./methods/loginUser"
import {updateUser} from "./methods/updateUser"

export class UserController {
  create = createUser;
  delete = deleteUser;
  getAllUsers = getAllUsers;
  getUserById = getUserById;
  login = loginUser;
  update = updateUser;
}