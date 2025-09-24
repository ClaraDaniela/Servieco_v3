import Planta from '../models/plantasdb';
import Generador from '../models/generadordb';
import Direccion from '../models/direccionesdb.js';
import Contacto from '../models/contactosdb.js'; 
import Tarifa from '../models/tarifadb.js';
import Moneda from '../models/monedadb.js';
import Email_contacto from '../models/emails_contactodb.js';
import Telefono_contacto from '../models/telefonos_contactodb.js';
import Servicio from '../models/serviciodb.js';
import Contrato from '..models/contratodb.js';

const PlantaInclude = [
                {
                    model: Direccion,
                    as: 'Direccion',
                    attributes: ['idDireccion', 'direccion', 'localidad', 'provincia', 'cp'] 
                },
                {
                    model: Generador, 
                    as: 'Generador', 
                    attributes: ['codigo', 'nombre', 'razon_social', 'descripcion', 'CUIT', 'tipo_contribucion', 'acepta_FCE', 'orden_compra', 'fecha_alta', 'estado', 'id_empresa'], // Ajusta los campos según tu modelo Planta
                    include: [
                        
                        {
                            model: Direccion, 
                            as: 'Direccion', 
                            attributes: ['idDireccion', 'direccion', 'localidad', 'provincia', 'cp'],
                        },
                        {
                            model: Moneda,
                            as: 'Moneda',
                            attributes: ['idMoneda', 'direccion', 'localidad', 'provincia', 'cp']
                        }
                    ]
                },
                {
                    model: Contacto, 
                    as: 'Contacto', 
                    attributes: ['nombre', 'apellido', 'cargo', 'Planta_idPlanta', 'Tipo_contacto_idTipo_contacto'], 
                    include: [
                                {
                                    model: Email_contacto,
                                    as: 'Email_contacto',
                                    attributes: ['idEmail_contacto', 'email', 'Contacto_nombre', 'Contacto_apellido', 'Contacto_Planta_idPlanta']
                                },
                                {
                                    model: Telefono_contacto,
                                    as: 'Telefono_contacto',
                                    attributes: ['idTelefono_contacto', 'num_telefono', 'Contacto_nombre', 'Contacto_apellido', 'Contacto_Planta_idPlanta']
                                }
                            ]
                },
                                {
                    model: Tarifa, 
                    as: 'Tarifa', 
                    attributes: ['id_tarifa', 'unidad', 'valor_unitario', 'feccha_vigencia'],
                    include: [
                                {
                                    model: Contrato,
                                    as: 'Contrato',
                                    attributes: ['id_contrato', 'estado', 'frecuencia', 'comentarios', 'condicion_pago']
                                },
                                {
                                    model: Servicio,
                                    as: 'Servicio',
                                    attributes: ['codigo', 'descripcion_servicio', 'categoria_id', 'tipo_servicio_id']
                                }
                            ]
                },
            ]


// Crear una nueva planta
const createPlanta = async (req, res) => {
    try {
        const nuevaPlanta = await Planta.create(req.body);
        return res.status(201).json(nuevaPlanta);
    } catch (error) {
        console.error("Error al crear la planta:", error);
        return res.status(500).json({ error: 'Error al crear la planta', detalle: error.message });
    }
};

// Eliminar una planta por ID
const deletePlantaById = async (req, res) => {
    const { idPlanta } = req.params;

    try {
        const planta = await Planta.findOne({ where: { idPlanta } });

        await planta.destroy();
        return res.status(200).json({ mensaje: `La planta con ID ${idPlanta} fue eliminada con éxito` });
    } catch (error) {
        console.error("Error al eliminar la planta:", error);
        return res.status(500).json({ error: 'Error en el servidor', detalle: error.message });
    }
};

// Actualizar una planta por ID
const updatePlantaById = async (req, res) => {
    const { idPlanta } = req.params;  

    try {
        const planta = await Planta.findOne({ where: { idPlanta } });

        await planta.update(req.body);
        return res.status(200).json({ mensaje: "Planta actualizada con éxito", planta });
    } catch (error) {
        console.error("Error al actualizar la planta:", error);
        return res.status(500).json({ error: 'Error en el servidor', detalle: error.message });
    }
};

export default { 
    getPlantasByCliente, 
    createPlanta, 
    deletePlantaById, 
    updatePlantaById 
};