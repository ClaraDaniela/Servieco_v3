const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('vehiculo_enganche', {
    Vehiculo_patente: {
      type: DataTypes.STRING(45),
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'vehiculo',
        key: 'patente'
      }
    },
    Enganche_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'enganche',
        key: 'id_enganche'
      }
    }
  }, {
    sequelize,
    tableName: 'vehiculo_enganche',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Vehiculo_patente" },
          { name: "Enganche_id" },
        ]
      },
      {
        name: "fk_Vehiculo_has_Enganche_Enganche1_idx",
        using: "BTREE",
        fields: [
          { name: "Enganche_id" },
        ]
      },
      {
        name: "fk_Vehiculo_has_Enganche_Vehiculo1_idx",
        using: "BTREE",
        fields: [
          { name: "Vehiculo_patente" },
        ]
      },
    ]
  });
};
