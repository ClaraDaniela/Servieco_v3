const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('detalle_viaje', {
    id_detalle_viaje: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    peso_total: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    peso_aceptado: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    remito: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    remitoGenerador: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    certificado: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    Viaje_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'viaje',
        key: 'id_viaje'
      }
    }
  }, {
    sequelize,
    tableName: 'detalle_viaje',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_detalle_viaje" },
        ]
      },
      {
        name: "fk_Detalle_viaje_Viaje1_idx",
        using: "BTREE",
        fields: [
          { name: "Viaje_id" },
        ]
      },
    ]
  });
};
