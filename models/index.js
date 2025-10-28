'use strict';

require('dotenv').config();

const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// load config dari config/config.js (bukan config.json)
const env = process.env.NODE_ENV || 'development';
const config = require(path.join(__dirname, '..', 'config', 'config.js'))[env];

// buat koneksi sequelize
const sequelize = config.use_env_variable
  ? new Sequelize(process.env[config.use_env_variable], config)
  : new Sequelize(
      config.database,
      config.username,
      config.password,
      config
    );

// import tiap model secara eksplisit
const User = require('./user')(sequelize, DataTypes);
const Biodata = require('./biodata')(sequelize, DataTypes);
const Pendidikan = require('./pendidikan')(sequelize, DataTypes);
const Pelatihan = require('./pelatihan')(sequelize, DataTypes);
const Pekerjaan = require('./pekerjaan')(sequelize, DataTypes);

// pasang relasi (associate)
if (User.associate) {
  User.associate({ Biodata });
}

if (Biodata.associate) {
  Biodata.associate({ User, Pendidikan, Pelatihan, Pekerjaan });
}

if (Pendidikan.associate) {
  Pendidikan.associate({ Biodata });
}

if (Pelatihan.associate) {
  Pelatihan.associate({ Biodata });
}

if (Pekerjaan.associate) {
  Pekerjaan.associate({ Biodata });
}

// export semuanya
module.exports = {
  sequelize,
  Sequelize,
  User,
  Biodata,
  Pendidikan,
  Pelatihan,
  Pekerjaan,
};
