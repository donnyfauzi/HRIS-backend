const { Biodata, Pendidikan, Pelatihan, Pekerjaan } = require('../../models');

const AdminController = {
  listCandidates: async (req, res) => {
    const rows = await Biodata.findAll({
      attributes: [
        'id',
        'nama_lengkap',
        'tempat_lahir',
        'tanggal_lahir',
        'posisi_dilamar',
      ],
      order: [['nama_lengkap', 'ASC']],
    });

    return res.json(rows);
  },

  detailCandidate: async (req, res) => {
    const b = await Biodata.findByPk(req.params.id, {
      include: [Pendidikan, Pelatihan, Pekerjaan],
    });

    if (!b) return res.status(404).json({ error: 'not found' });

    if (b.bersedia_ditempatkan !== null && b.bersedia_ditempatkan !== undefined) {
      b.bersedia_ditempatkan = b.bersedia_ditempatkan ? 'YA' : 'TIDAK';
    }

    return res.json(b);
  },

  deleteCandidate: async (req, res) => {
    const deleted = await Biodata.destroy({
      where: { id: req.params.id },
    });

    return res.json({ deleted: !!deleted });
  },
};

module.exports = AdminController;
