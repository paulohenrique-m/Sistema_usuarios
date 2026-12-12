import { Router } from 'express';
import * as usuario from '../controllers/usuario.controller';

const router = Router();

// READ
router.get('/', usuario.get_usuario);

// CREATE
router.post('/add_usuario', usuario.add_usuario);

// UPDATE
router.post('/update_usuario', usuario.update_usuario);

// DELETE
router.post('/delete_usuario', usuario.delete_usuario);

router.get('/calcular_rota_otimizada', usuario.melhor_rota);

export default router;
