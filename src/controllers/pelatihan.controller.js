const { Biodata, Pelatihan } = require('../../models');

const PelatihanController = {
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

      const rows = await Pelatihan.findAll({
        where: { biodata_id: bio.id },
        order: [['tahun', 'DESC']] 
      });

      return res.json(rows);
    } catch (err) {
      console.error('listMine pelatihan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  },

  createMine: async (req, res) => {
    try {
      const {
        nama_pelatihan, 
        penyelenggara,  
        sertifikat,     
        tahun           
      } = req.body;

      if (!nama_pelatihan || !tahun) {
        return res.status(400).json({
          error: 'nama_pelatihan dan tahun wajib diisi'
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

      const newRow = await Pelatihan.create({
        biodata_id: bio.id,
        nama_pelatihan,
        penyelenggara: penyelenggara || null,
        sertifikat: sertifikat ?? null, 
        tahun
      });

      return res.status(201).json({
        message: 'pelatihan ditambahkan',
        data: newRow
      });
    } catch (err) {
      console.error('createMine pelatihan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  }
};

module.exports = PelatihanController;
