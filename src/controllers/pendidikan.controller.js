const { Biodata, Pendidikan } = require('../../models');

const PendidikanController = {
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

      const rows = await Pendidikan.findAll({
        where: { biodata_id: bio.id },
        order: [['tahun_lulus', 'DESC']]
      });

      return res.json(rows);
    } catch (err) {
      console.error('listMine pendidikan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  },

  createMine: async (req, res) => {
    try {
      const {
        jenjang,        
        institusi,      
        jurusan,        
        tahun_lulus,    
        ipk             
      } = req.body;

      if (!jenjang || !institusi || !tahun_lulus) {
        return res.status(400).json({
          error: 'jenjang, institusi, dan tahun_lulus wajib diisi'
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

      const newRow = await Pendidikan.create({
        biodata_id: bio.id,
        jenjang,
        institusi,
        jurusan: jurusan || null,
        tahun_lulus,
        ipk: ipk || null
      });

      return res.status(201).json({
        message: 'pendidikan ditambahkan',
        data: newRow
      });
    } catch (err) {
      console.error('createMine pendidikan error:', err);
      return res.status(500).json({ error: 'server error' });
    }
  }
};

module.exports = PendidikanController;
