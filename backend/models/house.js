import {DataTypes} from "sequelize";
import { sequelize } from "../db/db.js";
import { User } from "./user.js";
import { Status } from "./status.js";



export const House = sequelize.define("houses", {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    address:{
        type: DataTypes.STRING,
        allowNull: false
    },
    price:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    seller_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            isInt: true
        }
    },
    status_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            isInt: true
        }
    },
    createdAt:{
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
            isDate: true
        }
    },
    updatedAt:{
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
            isDate: true
        }
    }

});

User.hasMany(House,{
    foreignKey: "seller_id",
    sourceKey: "id"
})
House.belongsTo(User,{
    foreignKey: "seller_id",
    targetKey: "id"
})

Status.hasMany(House,{
    foreignKey: "status_id",
    sourceKey: "id"
})
House.belongsTo(Status,{
    foreignKey: "status_id",
    targetKey: "id"
})
