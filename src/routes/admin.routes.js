const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');

router.get('/candidates', AdminController.listCandidates);
router.get('/candidates/:id', AdminController.detailCandidate);
router.delete('/candidates/:id', AdminController.deleteCandidate);

module.exports = router;
