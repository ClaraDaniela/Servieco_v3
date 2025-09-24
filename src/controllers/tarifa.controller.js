import Tarifa from '../models/tarifa';

const createTarifa = async (req, res) => {
    try {
        const nuevaTarifa = await Tarifa.create(req.body);
        return res.status(201).json(nuevaTarifa);
    } catch (error) {
        console.error("Error al crear tarifa:", error);
        return res.status(500).json({ error: "Error al crear la tarifa", detalle: error.message });
    }
};

const deleteTarifa = async (req, res) => {
    const { idTarifa } = req.params;

    try {
        const tarifa = await Tarifa.findOne({ where: { idTarifa } });

        await tarifa.destroy();
        return res.status(200).json({ 
            mensaje: `La tarifa con el ID ${idTarifa} fue eliminado con éxito` 
        });
    } catch (error) {
        console.error("Error al eliminar la tarifa:", error);
        return res.status(500).json({ error: "Error al eliminar tarifa", detalle: error.message });
    }
};

const updateTarifa = async (req, res) => {
    const { idTarifa } = req.params;

    try {
        const tarifa = await Tarifa.findOne({ where: { idTarifa } });

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "No se proporcionaron datos para actualizar" });
        }

        await tarifa.update(req.body);
        return res.status(200).json({ mensaje: "Tarifa de precios actualizada con éxito", tarifa });
    } catch (error) {
        console.error("Error al actualizar tarifa:", error);
        return res.status(500).json({ error: "Error al actualizar la tarifa", detalle: error.message });
    }
};

export default {
    createTarifa,
    deleteTarifa,
    updateTarifa
};