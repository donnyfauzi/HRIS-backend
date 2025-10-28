'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('pekerjaan', {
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
      nama_perusahaan: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      jabatan: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      mulai_kerja: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      selesai_kerja: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      deskripsi: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('pekerjaan');
  }
};
