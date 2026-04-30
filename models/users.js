
import DataTypes from "sequelize";
import sequelize from './index.js';

const User = sequelize.define('tbl_users', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  country_code: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  mobile_number: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  profile_image: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  date_of_birth: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  social_id: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  timezone: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'UTC',
  },
  otp: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  otp_expire_time: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  is_online: {
    type: DataTypes.TINYINT,
    comment: '0 => Logged-Out, 1 => Logged-In',
    defaultValue: 1,
  },
  is_active: {
    type: DataTypes.TINYINT,
    comment: '0 => In-active, 1 => Active',
    defaultValue: 1,
  },
  is_deleted: {
    type: DataTypes.TINYINT,
    comment: '0 => Not Deleted, 1 => Deleted',
    defaultValue: 0,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
  }
}, {
  freezeTableName: true
});


export default User;