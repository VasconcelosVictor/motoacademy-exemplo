const userRoutes = require("./usersRouter");
module.exports = (app, express) => {
    app.use(express.json());
    app.use(userRoutes);
};

