const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('ingreso_materiales', {
    id_ingreso_Materiales: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    marca_temporal_info: {
      type: DataTypes.DATE,
      allowNull: true
    },
    comentarios: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    responsable: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'personal',
        key: 'id_personal'
      }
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
    tableName: 'ingreso_materiales',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_ingreso_Materiales" },
        ]
      },
      {
        name: "fk_Ingreso_Materiales_Personal1_idx",
        using: "BTREE",
        fields: [
          { name: "responsable" },
        ]
      },
      {
        name: "fk_Ingreso_Materiales_Viaje1_idx",
        using: "BTREE",
        fields: [
          { name: "Viaje_id" },
        ]
      },
    ]
  });
};
