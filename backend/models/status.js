import {DataTypes} from "sequelize";
import { sequelize } from "../db/db.js";

export const Status = sequelize.define("status", {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type: DataTypes.STRING,
    },
    active:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {timestamps: false, freezeTableName: true});

