import { Router } from 'express';
import { loginPolice, registerPolice } from '../controllers/policeController';

const policeRouter = Router();

policeRouter.post('/register', registerPolice);
policeRouter.post('/login', loginPolice);

export default policeRouter;
