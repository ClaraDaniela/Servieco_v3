import { Router } from 'express';
import plantasController from '../controllers/plantas.controller.js';
import plantasMiddleware from '../middlewares/plantas.middleware.js';
import schemaValidator from '../middlewares/schemaValidator.js';
import plantasSchema from '../schemas/plantas.schema.js'; 

const route = Router();

route.get('/plantas', plantasMiddleware.existenPlantas, plantasController.getPlantasByCliente);
route.patch('/planta', schemaValidator(contactoSchema), plantasController.updatePlantaById.getPlantasByCliente);
route.post('/planta', schemaValidator(contactoSchema), plantasController.createPlanta);
route.delete('/planta/:', plantasMiddleware.existePlantaById, plantasController.deletePlantaById);

export default route;