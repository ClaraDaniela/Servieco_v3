const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('viaje', {
    id_viaje: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    num_manifiesto: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    Servicio_codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'servicio',
        key: 'codigo'
      }
    },
    Vehiculo_patente: {
      type: DataTypes.STRING(45),
      allowNull: false,
      references: {
        model: 'vehiculo',
        key: 'patente'
      }
    },
    Tratador_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tratador',
        key: 'id_tratador'
      }
    },
    hora_llegada: {
      type: DataTypes.TIME,
      allowNull: true
    },
    hora_salida: {
      type: DataTypes.TIME,
      allowNull: true
    },
    Planta_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'planta',
        key: 'id_planta'
      }
    },
    destino_real: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    relleno: {
      type: DataTypes.TINYINT,
      allowNull: true
    },
    propio: {
      type: DataTypes.ENUM('SI','NO','TERCERIZADO'),
      allowNull: true
    },
    Personal_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'personal',
        key: 'id_personal'
      }
    },
    estado: {
      type: DataTypes.ENUM('En proceso','Reprogramar','Realizado'),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'viaje',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_viaje" },
        ]
      },
      {
        name: "fk_Viaje_Servicio1_idx",
        using: "BTREE",
        fields: [
          { name: "Servicio_codigo" },
        ]
      },
      {
        name: "fk_Viaje_Vehiculo1_idx",
        using: "BTREE",
        fields: [
          { name: "Vehiculo_patente" },
        ]
      },
      {
        name: "fk_Viaje_Tratador1_idx",
        using: "BTREE",
        fields: [
          { name: "Tratador_id" },
        ]
      },
      {
        name: "fk_Viaje_Planta1_idx",
        using: "BTREE",
        fields: [
          { name: "Planta_id" },
        ]
      },
      {
        name: "fk_Viaje_Personal1_idx",
        using: "BTREE",
        fields: [
          { name: "Personal_id" },
        ]
      },
    ]
  });
};
