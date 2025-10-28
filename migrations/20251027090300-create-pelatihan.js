'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pelatihan', {
      id: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      biodata_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: { model: 'biodata', key: 'id' },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      nama_pelatihan: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      penyelenggara: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      tahun: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('pelatihan');
  }
};
