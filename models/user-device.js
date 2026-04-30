import moment from "moment";
import DataTypes from "sequelize";
import sequelize from './index.js';
import User from "./users.js";

const UserDevice = sequelize.define('tbl_user_devices', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.BIGINT,
    allowNull: true,
    references: {
      model: "tbl_users",
      key: "id",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  token: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  device_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  device_type: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  device_token: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  ip: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  uuid: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  os_version: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  app_version: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  api_version: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  voip_token: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  }
}, {
  freezeTableName: true
});

User.hasMany(UserDevice, { foreignKey: 'user_id', as: 'userDeviceInformation', });
UserDevice.belongsTo(User, { foreignKey: 'user_id', as: 'userInfo' });

export default UserDevice;