'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // ===== BIODATA =====
    // field baru sesuai form lampiran
    await queryInterface.addColumn('biodata', 'no_ktp', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'jenis_kelamin', {
      type: Sequelize.STRING,
      allowNull: true, // contoh: 'Laki-Laki' / 'Perempuan'
    });

    await queryInterface.addColumn('biodata', 'agama', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'golongan_darah', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'status_perkawinan', {
      type: Sequelize.STRING,
      allowNull: true, // contoh: 'Menikah' / 'Belum Menikah'
    });

    await queryInterface.addColumn('biodata', 'alamat_ktp', {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'alamat_tinggal', {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'email', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'kontak_darurat', {
      type: Sequelize.STRING,
      allowNull: true, // orang terdekat yg bisa dihubungi
    });

    await queryInterface.addColumn('biodata', 'skill', {
      type: Sequelize.TEXT,
      allowNull: true,
    });

    await queryInterface.addColumn('biodata', 'bersedia_ditempatkan', {
      type: Sequelize.BOOLEAN,
      allowNull: true, // true = YA, false = TIDAK
    });

    await queryInterface.addColumn('biodata', 'gaji_diharapkan', {
      type: Sequelize.INTEGER,
      allowNull: true, // penghasilan yang diharapkan /bulan
    });

    // ===== PENDIDIKAN =====
    await queryInterface.addColumn('pendidikan', 'ipk', {
      type: Sequelize.DECIMAL(4, 2),
      allowNull: true, // contoh: 3.75
    });

    // ===== PELATIHAN =====
    await queryInterface.addColumn('pelatihan', 'sertifikat', {
      type: Sequelize.BOOLEAN,
      allowNull: true, // true = ada sertifikat
    });

    // ===== PEKERJAAN =====
    await queryInterface.addColumn('pekerjaan', 'pendapatan_terakhir', {
      type: Sequelize.INTEGER,
      allowNull: true, // gaji terakhir, angka bulanan
    });

    // perhatikan: TIDAK ada kolom 'tahun' lagi
  },

  async down(queryInterface, Sequelize) {
    // rollback kalau perlu
    await queryInterface.removeColumn('biodata', 'no_ktp');
    await queryInterface.removeColumn('biodata', 'jenis_kelamin');
    await queryInterface.removeColumn('biodata', 'agama');
    await queryInterface.removeColumn('biodata', 'golongan_darah');
    await queryInterface.removeColumn('biodata', 'status_perkawinan');
    await queryInterface.removeColumn('biodata', 'alamat_ktp');
    await queryInterface.removeColumn('biodata', 'alamat_tinggal');
    await queryInterface.removeColumn('biodata', 'email');
    await queryInterface.removeColumn('biodata', 'kontak_darurat');
    await queryInterface.removeColumn('biodata', 'skill');
    await queryInterface.removeColumn('biodata', 'bersedia_ditempatkan');
    await queryInterface.removeColumn('biodata', 'gaji_diharapkan');

    await queryInterface.removeColumn('pendidikan', 'ipk');

    await queryInterface.removeColumn('pelatihan', 'sertifikat');

    await queryInterface.removeColumn('pekerjaan', 'pendapatan_terakhir');
  }
};
