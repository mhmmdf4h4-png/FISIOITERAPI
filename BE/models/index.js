import sequelize from "../config/database.js";
import { Sequelize } from "sequelize";
import User from "./user.js";

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.User = User; // langsung assign, tidak perlu memanggil fungsi

export default db;
