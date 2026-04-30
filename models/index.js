import Sequelize from 'sequelize';

const sequelize = new Sequelize('aitask', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
})

sequelize
  .authenticate()
  .then(async () => {
    await sequelize.sync({ alter: true });
    console.log('Connection has been established successfully.');
  })
  .catch(error => {
    console.error('Unable to connect to the database: ', error);
  });

export default sequelize;