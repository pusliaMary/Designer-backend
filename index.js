const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const servicesRoutes = require('./services/routes');
const portfolioRoutes = require('./portfolio/routes');
const reviewsRoutes = require('./reviews/routes');
const aboutRoutes = require('./about/routes');
const authRoutes = require('./login/routes');
const contactsRoutes = require('./contacts/routes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const { notFound, errorHandler } = require('./auth/error.middleware')
require('dotenv').config();

mongoose.set('strictQuery', false);

const PORT = process.env.PORT || 8000;

const allowedOrigins = [
    "https://designer-olesya-martin.netlify.app",
    "http://localhost:3000",
    "http://localhost:8000",
    "https://designer-olesya-martin.netlify.app/auth",
    "https://designer-olesya-martin.netlify.app/admin"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
    allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization"],
    exposedHeaders: ["Set-Cookie"],
    credentials: true,
};




app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(bodyParser.json({}));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

mongoose
    .connect(process.env.MONGODB_LINK)
    .then(() => console.log('WE WERE CONNECTED TO MONGO'))
    .catch(err => console.log(err));

app.use('/api', servicesRoutes);
app.use('/api', portfolioRoutes);
app.use('/api', reviewsRoutes);
app.use('/api', aboutRoutes);
app.use('/api', contactsRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api', authRoutes);


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`I AM LISTENING ON PORT ${PORT}`);
});
