const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('generador_tratador_km', {
    Generador_codigo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'generador',
        key: 'codigo'
      }
    },
    Tratador_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'tratador',
        key: 'id_tratador'
      }
    },
    km_estimado: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'generador_tratador_km',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "Generador_codigo" },
          { name: "Tratador_id" },
        ]
      },
      {
        name: "fk_Generador_has_Tratador_Tratador1_idx",
        using: "BTREE",
        fields: [
          { name: "Tratador_id" },
        ]
      },
      {
        name: "fk_Generador_has_Tratador_Generador1_idx",
        using: "BTREE",
        fields: [
          { name: "Generador_codigo" },
        ]
      },
    ]
  });
};
