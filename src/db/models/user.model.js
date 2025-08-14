module.exports = (sequelize, dataTypes) => {
  const user = sequelize.define(
    'User',
    {
      name: { type: dataTypes.STRING, allowNull: false },
      email: { type: dataTypes.STRING, allowNull: false, unique: true },
      contact: { type: dataTypes.STRING },
      address: { type: dataTypes.STRING },
      bio: { type: dataTypes.TEXT },
    },
    { timestamps: true }
  );
  return user;
};
