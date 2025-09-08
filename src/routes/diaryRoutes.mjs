import express from 'express';
import { deleteEntry,updateEntey,createEntry,getEntries,getEntry } from '../controllers/diaryController.mjs';
import { validateEntry } from '../utils/diaryValidator.mjs';
import protect from '../middlewares/authMiddleware.mjs';


const router = express.Router();
router.use(protect);


router.route('/')
  .get(getEntries)
  .post(validateEntry,createEntry);


router.route('/:id')
  .get(getEntry)
  .put(updateEntey)
  .delete(deleteEntry)


export default router;