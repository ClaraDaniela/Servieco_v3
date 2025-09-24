import { Router } from 'express';
import generadoresController from '../controllers/generadores.controller.js';
import generadoresMiddleware from '../middlewares/generadores.middleware.js';
import schemaValidator from '../middlewares/schemaValidator.js';
import generadorSchema from '../schemas/generadores.schema.js'; 

const route = Router();

route.get('/clientes', clientesMiddleware.existenClientes, clientesController.getAllClientes);
route.get('/clientes/:codigo', clientesMiddleware.existeClienteById, clientesController.getClienteById);
route.post('/clientes', schemaValidator(clienteSchema), clientesController.createCliente);
route.delete('/clientes/:codigo', clientesMiddleware.existeClienteById, clientesController.deleteClienteById);

export default route;