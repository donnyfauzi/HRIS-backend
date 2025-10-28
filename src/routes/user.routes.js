const express = require('express');
const router = express.Router();
const BiodataController = require('../controllers/biodata.controller');
const PendidikanController = require('../controllers/pendidikan.controller');
const PelatihanController = require('../controllers/pelatihan.controller');
const PekerjaanController = require('../controllers/pekerjaan.controller');

router.get('/biodata', BiodataController.getMine);
router.post('/biodata', BiodataController.upsertMine);

router.get('/pendidikan', PendidikanController.listMine);
router.post('/pendidikan', PendidikanController.createMine);

router.get('/pelatihan', PelatihanController.listMine);
router.post('/pelatihan', PelatihanController.createMine);

router.get('/pekerjaan', PekerjaanController.listMine);
router.post('/pekerjaan', PekerjaanController.createMine);

module.exports = router;
