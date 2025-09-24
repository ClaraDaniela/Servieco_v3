const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('material', {
    id_material: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    unidad: {
      type: DataTypes.STRING(20),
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
    tableName: 'material',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_material" },
        ]
      },
      {
        name: "fk_Material_Viaje1_idx",
        using: "BTREE",
        fields: [
          { name: "Viaje_id" },
        ]
      },
    ]
  });
};
