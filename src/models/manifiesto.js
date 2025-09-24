const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('manifiesto', {
    id_manifiesto: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    numero: {
      type: DataTypes.STRING(45),
      allowNull: false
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
    tableName: 'manifiesto',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_manifiesto" },
        ]
      },
      {
        name: "fk_Manifiesto_Viaje1_idx",
        using: "BTREE",
        fields: [
          { name: "Viaje_id" },
        ]
      },
    ]
  });
};
