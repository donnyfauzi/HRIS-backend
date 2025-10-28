'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn('biodata', 'alamat');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn('biodata', 'alamat', {
      type: Sequelize.TEXT,
      allowNull: false,
    });
  }
};

