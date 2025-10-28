'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pendidikan', {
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
      jenjang: {
        type: Sequelize.STRING(50), // SMA / D3 / S1
        allowNull: false,
      },
      institusi: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      jurusan: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      tahun_lulus: {
        type: Sequelize.INTEGER, // pakai YEAR(4), tapi Sequelize pakai int
        allowNull: true,
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('pendidikan');
  }
};
