module.exports = (sequelize, dataTypes) => {
  const company = sequelize.define(
    'Company',
    {
      name: { type: dataTypes.STRING, allowNull: false },
      email: { type: dataTypes.STRING, allowNull: false, unique: true },
      location: { type: dataTypes.STRING },
      phoneNumber: { type: dataTypes.STRING },
      address: { type: dataTypes.STRING },
      bio: { type: dataTypes.TEXT },
    },
    { timestamps: true }
  );
  return company;
};
