const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('turno', {
    id_turno: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    tipo: {
      type: DataTypes.STRING(45),
      allowNull: true
    },
    horario_entrada: {
      type: DataTypes.TIME,
      allowNull: false
    },
    horario_salida: {
      type: DataTypes.TIME,
      allowNull: false
    },
    dias: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    id_personal: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'personal',
        key: 'id_personal'
      }
    },
    id_contrato: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'contrato',
        key: 'id_contrato'
      }
    }
  }, {
    sequelize,
    tableName: 'turno',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id_turno" },
        ]
      },
      {
        name: "fk_Turno_Operario1_idx",
        using: "BTREE",
        fields: [
          { name: "id_personal" },
        ]
      },
      {
        name: "fk_Turno_Contrato1_idx",
        using: "BTREE",
        fields: [
          { name: "id_contrato" },
        ]
      },
    ]
  });
};
