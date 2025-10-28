'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Pendidikan extends Model {
    static associate(models) {
      Pendidikan.belongsTo(models.Biodata, { foreignKey: 'biodata_id' });
    }
  }

  Pendidikan.init(
    {
      biodata_id: DataTypes.BIGINT,
      jenjang: DataTypes.STRING,
      institusi: DataTypes.STRING,
      jurusan: DataTypes.STRING,
      tahun_lulus: DataTypes.INTEGER,
      ipk: DataTypes.DECIMAL(4, 2)
    },
    {
      sequelize,
      modelName: 'Pendidikan',
      tableName: 'pendidikan'
    }
  );

  return Pendidikan;
};
