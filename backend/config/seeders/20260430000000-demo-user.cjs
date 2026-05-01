'use strict';

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('status', [
      {
        id: 1,
        name: 'disponible',
      },
      {
        id: 2,
        name: 'Vendido',
      }
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('status', null, {});
  }
};
