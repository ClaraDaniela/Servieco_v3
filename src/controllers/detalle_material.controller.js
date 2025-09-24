import Detalle_Material from "../models/detallematerial";

const getDetalleMaterial = async (req, res) => {
    try {
        const detallematerial = await Detalle_Material.findAll();
        res.status(200).json(detallematerial);
    } catch (error) {
        console.error("Error al obtener detalle del material:", error);
        res.status(500).json({ error: "Error al obtener detalle del material", detalle: error.message });
    }
};

const createDetalleMaterial = async (req, res) => {
    try {
        const nuevoDetalleMaterial = await Detalle_Material.create(req.body);
        res.status(201).json(nuevoDetalleMaterial);
    } catch (error) {
        console.error("Error al crear detalle de material:", error);
        res.status(500).json({ error: "Error al crear detalle de material", detalle: error.message });
    }
};

const updateDetalleMaterial = async (req, res) => {
    const { idDetalleMaterial } = req.params;

    try {
        const detallematerial = await Detalle_Material.findByPk(idDetalleMaterial);

        await detallematerial.update(req.body);
        res.status(200).json({ mensaje: "Detalle de material actualizado con éxito", detallematerial });
    } catch (error) {
        console.error("Error al actualizar detalle de compra:", error);
        res.status(500).json({ error: "Error al actualizar detalle de material", detalle: error.message });
    }
};

const deleteDetalleMaterial = async (req, res) => {
    const { idDetalleMaterial } = req.params;

    try {
        const detallematerial = await Detalle_Material.findByPk(idDetalleMaterial);

        await detallematerial.destroy();
        res.status(200).json({ mensaje: `Detalle de material con ID ${idDetalleMaterial} eliminado con éxito` });
    } catch (error) {
        console.error("Error al eliminar detalle:", error);
        res.status(500).json({ error: "Error al eliminar detalle", detalle: error.message });
    }
};

export default {
    getDetalleMaterial,
    createDetalleMaterial,
    updateDetalleMaterial,
    deleteDetalleMaterial
};