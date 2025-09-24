import Generador from '../models/generador.js';
import Direccion from '../models/direccion.js';
import Planta from '../models/planta.js'; 
import Contacto from '../models/contacto.js'; 
import Tarifa from '../models/tarifa.js';
import Moneda from '../models/moneda.js';
import Email_contacto from '../models/email_contacto.js';
import Telefono_contacto from '../models/telefono_contacto.js';

const clientesInclude = [
                {
                    model: Direccion,
                    as: 'Direccion',
                    attributes: ['idDireccion', 'direccion', 'localidad', 'provincia', 'cp'] 
                },
                {
                    model: Planta, // Relación con Planta
                    as: 'Plantas', // Nombre de la relación definida en el modelo Cliente
                    attributes: ['idPlanta', 'Cliente_codigo', 'Direccion_idDireccion', 'tipo_plataforma', 'Metrica_precios_idMetrica_precios', 'Condicion_administrativa_idCondicion_administrativa'], // Ajusta los campos según tu modelo Planta
                    include: [
                        {
                            model: Contacto, // Relación con Contacto de la planta
                            as: 'Contactos', // Nombre de la relación definida en el modelo Planta
                            attributes: ['nombre', 'apellido', 'cargo', 'Planta_idPlanta', 'Tipo_contacto_idTipo_contacto'], // Ajusta los campos según tu modelo Contacto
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
                            ],
                            model: Direccion, // direccion de la planta
                            as: 'Planta', // Nombre de la relación definida en el modelo Planta
                            attributes: ['nombre', 'apellido', 'cargo', 'Planta_idPlanta', 'Tipo_contacto_idTipo_contacto'], // Ajusta los campos según tu modelo Contacto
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
                            model: Moneda,
                            as: 'Moneda',
                            attributes: ['idMoneda', 'direccion', 'localidad', 'provincia', 'cp']
                        },
                        {
                            model: Direccion,
                            as: 'Direccion',
                            attributes: ['idDireccion', 'direccion', 'localidad', 'provincia', 'cp']
                        },
                        {
                            model: Tarifa,
                            as: 'Tarifa',
                            attributes: ['idTarifa', 'referencia', 'unidad', 'valor_unitario', 'fecha_vigencia']
                        }
                    ]
                }
            ]

// Obtener todos los clientes, incluyendo plantas y contactos de las plantas
const getAllClientes = async (req, res) => {
    try {
        const generador = await Generador.findAll({
            include: generadorInclude
        });
        
        res.status(200).json(clientes);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los clientes c", detalle: error.message });
    }
};

// Obtener cliente por código
const getClienteById = async (req, res) => {
    const { codigo } = req.params;

    const cliente = await Cliente.findOne({
        where: { codigo },
        include: clientesInclude
    });

    res.status(200).json(cliente);
};

// Obtener cliente por su nombre
const getClienteByname = async (req, res) => {
    const { nombre } = req.params;

    const cliente = await Cliente.findOne({
        where: { nombre },
        include: clientesInclude
    });

    res.status(200).json(cliente);
};

// Crear un nuevo cliente
const createCliente = async (req, res) => {
    try {
        const nuevoCliente = await Cliente.create(req.body);
        res.status(201).json(nuevoCliente);
    } catch (error) {
        console.error("Error al crear el cliente:", error);
        return res.status(500).json({ error: "Error al crear el cliente", detalle: error.message });
    }
};

// Eliminar cliente por código
const deleteClienteById = async (req, res) => {
    const { codigo } = req.params;
    try {
        const cliente = await Cliente.findOne({ where: { codigo } });
        await cliente.destroy();
        res.status(200).json({ mensaje: `El cliente con el código ${codigo} fue eliminado con éxito` });
    } catch (error) {
        console.error("Error al eliminar el cliente:", error);
        return res.status(500).json({ error: "Error al eliminar el cliente", detalle: error.message });
    }
};

export default { getAllClientes, getClienteById, createCliente, deleteClienteById, getClienteByname };