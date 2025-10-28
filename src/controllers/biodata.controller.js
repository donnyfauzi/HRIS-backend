const { Biodata, Pendidikan, Pelatihan, Pekerjaan } = require('../../models');

const BiodataController = {
  getMine: async (req, res) => {
    try {
      const data = await Biodata.findOne({
        where: { user_id: req.user.id },
        include: [
          { model: Pendidikan },
          { model: Pelatihan },
          { model: Pekerjaan }
        ],
      });

      if (data && data.bersedia_ditempatkan !== null && data.bersedia_ditempatkan !== undefined) {
        data.bersedia_ditempatkan = data.bersedia_ditempatkan ? 'YA' : 'TIDAK';
      }

      return res.json(data);
    } catch (err) {
      console.error('getMine error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  },

  upsertMine: async (req, res) => {
    try {

      const {
        posisi_dilamar,
        nama_lengkap,
        no_ktp,
        tempat_lahir,
        tanggal_lahir,
        jenis_kelamin,
        agama,
        golongan_darah,
        status_perkawinan,
        alamat_ktp,
        alamat_tinggal,
        email,
        no_telp,
        kontak_darurat,
        skill,
        bersedia_ditempatkan,
        gaji_diharapkan
      } = req.body;

      const payload = {
        user_id: req.user.id,
        posisi_dilamar,
        nama_lengkap,
        no_ktp,
        tempat_lahir,
        tanggal_lahir,          
        jenis_kelamin,          
        agama,
        golongan_darah,
        status_perkawinan,     
        alamat_ktp,
        alamat_tinggal,
        email,                  
        no_telp,
        kontak_darurat,         
        skill,                  
        bersedia_ditempatkan: bersedia_ditempatkan === 'YA' ? true : false,   
        gaji_diharapkan         
      };

      const existing = await Biodata.findOne({
        where: { user_id: req.user.id },
      });

      if (!existing) {
        const created = await Biodata.create(payload);
        return res.status(201).json(created);
      } else {
        await existing.update(payload);
        return res.json(existing);
      }
    } catch (err) {
      console.error('upsertMine error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  },
};

module.exports = BiodataController;
