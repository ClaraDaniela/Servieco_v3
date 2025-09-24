const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tarifa_servicio', {
    Tarifa_id_tarifa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'tarifa',
        key: 'id_tarifa'
      }
    },
    Servicio_codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'servicio',
        key: 'codigo'
      }
    }
  }, {
    sequelize,
    tableName: 'tarifa_servicio',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Tarifa_id_tarifa" },
          { name: "Servicio_codigo" },
        ]
      },
      {
        name: "fk_Tarifa_has_Servicio_Servicio1_idx",
        using: "BTREE",
        fields: [
          { name: "Servicio_codigo" },
        ]
      },
      {
        name: "fk_Tarifa_has_Servicio_Tarifa1_idx",
        using: "BTREE",
        fields: [
          { name: "Tarifa_id_tarifa" },
        ]
      },
    ]
  });
};
