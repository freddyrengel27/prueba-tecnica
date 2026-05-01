/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.createTable('status', {
    id:{
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
      type: Sequelize.STRING,    
    },
    active:{
      type: Sequelize.BOOLEAN,
      defaultValue: true
    },
    });
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.dropTable('status');
  }
    
};  

