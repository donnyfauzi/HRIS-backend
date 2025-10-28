'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Pelatihan extends Model {
    static associate(models) {
      Pelatihan.belongsTo(models.Biodata, { foreignKey: 'biodata_id' });
    }
  }

  Pelatihan.init(
    {
      biodata_id: DataTypes.BIGINT,
      nama_pelatihan: DataTypes.STRING,
      penyelenggara: DataTypes.STRING,
      sertifikat: DataTypes.BOOLEAN,
      tahun: DataTypes.INTEGER
    },
    {
      sequelize,
      modelName: 'Pelatihan',
      tableName: 'pelatihan'
    }
  );

  return Pelatihan;
};
