import { Router } from 'express';
import { upload } from '../middleware/upload';
import { validateCandidate, validateWorkExperience } from '../middleware/validation';
import {
  createCandidate,
  getCandidates,
  getCandidateById,
  deleteCandidate,
} from '../controllers/candidateController';

const router = Router();

router.get('/', getCandidates);
router.get('/:id', getCandidateById);
router.post('/', upload.single('cv'), validateCandidate, validateWorkExperience, createCandidate);
router.delete('/:id', deleteCandidate);

export default router;
