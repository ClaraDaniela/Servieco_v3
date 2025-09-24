import viaje from '../models/init-models'

const getViajeById = async (req, res) => {
    const {idViaje} = req.params;
    try {
        const viaje = await Viaje.findAll({
            where: {idViaje}
        })
        return res.status(200).json(viaje)
    } catch(error) {
        console.error(`Error al obtener el viaje con el id ${idViaje}:`, error)
        return res.status(500).json({error: "Error en el servidor"})
    }
}

const createViaje = async (req, res) => {
    try {
        const nuevoViaje = await Viaje.create(req.body);
        return res.status(201).json(nuevoViaje);
    } catch (error) {
        console.error("Error al crear el viaje:", error);
        return res.status(500).json({ error: "Error al crear el viaje", detalle: error.message });
    }
}

const deleteViaje = async (req, res) => {
    const { idViaje } = req.params;

    try {
        const viaje = await Viaje.findOne({ where: { idViaje } });

        await Viaje.destroy();
        return res.status(200).json({ 
            mensaje: `El viaje con el id ${ idViaje } fue eliminado con éxito` 
        });
    } catch (error) {
        console.error("Error al eliminar el viaje:", error);
        return res.status(500).json({ error: "Error al eliminar el viaje", detalle: error.message });
    }
};

const updateViaje = async (req, res) => {
    const { idViaje } = req.params;

    try {
        const viaje = await Viaje.findOne({ where: { idViaje } });

        await viaje.update(req.body);
        return res.status(200).json({ mensaje: "Viaje actualizado con éxito", viaje });
    } catch (error) {
        console.error("Error al actualizar el viaje:", error);
        return res.status(500).json({ error: "Error al actualizar el viaje", detalle: error.message });
    }
};

export default { getViajeById, createViaje, deleteViaje, updateViaje };