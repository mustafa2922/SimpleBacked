import express from 'express'
import { getNotes, updateNote, deleteNote, getNote, createNote } from '../controllers/notesController.js'

const router = express.Router()

router.get('/get', getNotes)
router.post('/create',createNote)
router.get('/getNote/:id', getNote)
router.put('/update/:id',updateNote)
router.delete('/delete/:id',deleteNote) 

export default router