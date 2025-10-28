'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Pekerjaan extends Model {
    static associate(models) {
      Pekerjaan.belongsTo(models.Biodata, { foreignKey: 'biodata_id' });
    }
  }

  Pekerjaan.init(
    {
      biodata_id: DataTypes.BIGINT,
      nama_perusahaan: DataTypes.STRING,
      jabatan: DataTypes.STRING,
      mulai_kerja: DataTypes.DATEONLY,
      selesai_kerja: DataTypes.DATEONLY,
      deskripsi: DataTypes.TEXT,
      pendapatan_terakhir: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Pekerjaan',
      tableName: 'pekerjaan'
    }
  );

  return Pekerjaan;
};
