const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('detallematerial', {
    idDetalleMaterial: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    unidad: {
      type: DataTypes.STRING(45),
      allowNull: false
    },
    cantidad: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    detalle: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    Material_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'material',
        key: 'id_material'
      }
    }
  }, {
    sequelize,
    tableName: 'detallematerial',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "idDetalleMaterial" },
        ]
      },
      {
        name: "fk_DetalleMaterial_Material1_idx",
        using: "BTREE",
        fields: [
          { name: "Material_id" },
        ]
      },
    ]
  });
};
