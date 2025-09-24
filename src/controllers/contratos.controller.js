import Contrato from "../models/contrato";

const getContratos = async (req, res) => {
    try {
        const contratos = await Contrato.findAll();
        res.status(200).json(contratos);
    } catch (error) {
        console.error("Error al obtener contrato:", error);
        res.status(500).json({ error: "Error al obtener contratos", detalle: error.message });
    }
};

const createContrato = async (req, res) => {
    try {
        const nuevoContrato = await Contrato.create(req.body);
        res.status(201).json(nuevoContrato);
    } catch (error) {
        console.error("Error al crear contrato:", error);
        res.status(500).json({ error: "Error al crear contrato", detalle: error.message });
    }
};

const updateContrato = async (req, res) => {
    const { idContrato } = req.params;

    try {
        const contrato = await Contrato.findByPk(idContrato);

        await contrato.update(req.body);
        res.status(200).json({ mensaje: "Contrato actualizado con éxito", contrato });
    } catch (error) {
        console.error("Error al actualizar contrato:", error);
        res.status(500).json({ error: "Error al actualizar contrato", detalle: error.message });
    }
};

const deleteContrato = async (req, res) => {
    const { idContrato} = req.params;

    try {
        const contrato = await Contrato.findByPk(idContrato);

        await contrato.destroy();
        res.status(200).json({ mensaje: `Contrato con ID ${idContrato} eliminado con éxito` });
    } catch (error) {
        console.error("Error al eliminar contrato:", error);
        res.status(500).json({ error: "Error al eliminar contrato", detalle: error.message });
    }
};

export default {
    getContrato,
    createContrato,
    updateContrato,
    deleteContrato
};