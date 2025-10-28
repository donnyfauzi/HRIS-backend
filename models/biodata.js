'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Biodata extends Model {
        static associate(models) {
            Biodata.belongsTo(models.User, { foreignKey: 'user_id' });
            Biodata.hasMany(models.Pendidikan, { foreignKey: 'biodata_id' });
            Biodata.hasMany(models.Pelatihan,  { foreignKey: 'biodata_id' });
            Biodata.hasMany(models.Pekerjaan,  { foreignKey: 'biodata_id' });
        }
    }

    Biodata.init(
        {
            user_id: DataTypes.BIGINT,
            posisi_dilamar: DataTypes.STRING,
            nama_lengkap: DataTypes.STRING,
            no_ktp: DataTypes.STRING,
            tempat_lahir: DataTypes.STRING,
            tanggal_lahir: DataTypes.DATEONLY,
            jenis_kelamin: DataTypes.STRING,
            agama: DataTypes.STRING,
            golongan_darah: DataTypes.STRING,
            status_perkawinan: DataTypes.STRING,
            alamat_ktp: DataTypes.TEXT,
            alamat_tinggal: DataTypes.TEXT,
            email: DataTypes.STRING,
            no_telp: DataTypes.STRING,
            kontak_darurat: DataTypes.STRING,
            skill: DataTypes.TEXT,
            bersedia_ditempatkan: DataTypes.BOOLEAN,  
            gaji_diharapkan: DataTypes.INTEGER
        },
        {
            sequelize,
            modelName: 'Biodata',
            tableName: 'biodata'
        }
    );

  return Biodata;

};
