const { Biodata, Pekerjaan } = require('../../models');

const PekerjaanController = {
  listMine: async (req, res) => {
    try {
      const bio = await Biodata.findOne({
        where: { user_id: req.user.id }
      });

      if (!bio) {
        return res.status(404).json({
          error: 'biodata belum ada, isi biodata dulu'
        });
      }

      const rows = await Pekerjaan.findAll({
        where: { biodata_id: bio.id },
        order: [['selesai_kerja', 'DESC']] 
      });

      return res.json(rows);
    } catch (err) {
      console.error('listMine pekerjaan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  },

  createMine: async (req, res) => {
    try {
      const {
        nama_perusahaan,      
        jabatan,              
        pendapatan_terakhir,  
        mulai_kerja,          
        selesai_kerja,        
        deskripsi             
      } = req.body;

      if (!nama_perusahaan || !jabatan) {
        return res.status(400).json({
          error: 'nama_perusahaan dan jabatan wajib diisi'
        });
      }

      const bio = await Biodata.findOne({
        where: { user_id: req.user.id }
      });

      if (!bio) {
        return res.status(400).json({
          error: 'biodata belum ada, isi biodata dulu via /me/biodata'
        });
      }

      const newRow = await Pekerjaan.create({
        biodata_id: bio.id,
        nama_perusahaan,
        jabatan,
        pendapatan_terakhir: pendapatan_terakhir || null,
        mulai_kerja: mulai_kerja || null,
        selesai_kerja: selesai_kerja || null,
        deskripsi: deskripsi || null
      });

      return res.status(201).json({
        message: 'pekerjaan ditambahkan',
        data: newRow
      });
    } catch (err) {
      console.error('createMine pekerjaan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  }
};

module.exports = PekerjaanController;
