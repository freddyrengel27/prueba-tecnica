/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.createTable('users', {
    id:{
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    names:{
      type: Sequelize.STRING,    
    },
    email:{
      type: Sequelize.STRING,    
    },
    password:{
      type: Sequelize.STRING,    
    },
    isActive:{
      type: Sequelize.BOOLEAN,
      defaultValue: true
    },
    createdAt:{
      type: Sequelize.DATE,
    },
    updatedAt:{
      type: Sequelize.DATE,
    }
    });
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.dropTable('users');
  }
    
};  

