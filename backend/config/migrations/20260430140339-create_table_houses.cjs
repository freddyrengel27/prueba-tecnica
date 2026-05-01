/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.createTable('houses', {
    id:{
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    address:{
      type: Sequelize.STRING,    
    },
    price:{
      type: Sequelize.INTEGER   
    },
    createdAt:{
      type: Sequelize.DATE,
    },
    updatedAt:{
      type: Sequelize.DATE,
    },
    seller_id:{
      type: Sequelize.INTEGER,
      references:{
        model: "users",
        key: "id"
      },
      onDelete: "cascade",
      onUpdate: "cascade"
    },
    status_id:{
      type: Sequelize.INTEGER,
      references:{
        model: "status",
        key: "id"
      },
      onDelete: "cascade",
      onUpdate: "cascade"
    }
    });
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.dropTable('houses');
  }
    
};  

