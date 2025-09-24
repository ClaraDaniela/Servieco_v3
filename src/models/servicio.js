const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('servicio', {
    codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    descripcion_servicio: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    categoria_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'categoria_servicio',
        key: 'id_categoria_servicio'
      }
    },
    tipo_servicio_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipo_servicio',
        key: 'id_tipo_servicio'
      }
    }
  }, {
    sequelize,
    tableName: 'servicio',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "codigo" },
        ]
      },
      {
        name: "fk_Servicio_Clasificacion_servicio1_idx",
        using: "BTREE",
        fields: [
          { name: "categoria_id" },
        ]
      },
      {
        name: "fk_Servicio_Tipo_servicio1_idx",
        using: "BTREE",
        fields: [
          { name: "tipo_servicio_id" },
        ]
      },
    ]
  });
};
