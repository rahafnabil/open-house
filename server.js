// --------------- IMPORTS ------------------- //
const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express()

const mongoose = require("mongoose")
const methodOverride = require("method-override")
const morgan = require("morgan")
const session = require('express-session')
const { MongoStore } = require('connect-mongo')

const isSignedIn = require('./middleware/is-signed-in')
const passUserToView = require('./middleware/pass-user-to-view')
const authCtrl = require('./controllers/auth')


// ---------- MONGODB CONNECTION ------------- //
mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

// -------------- MIDDLEWARE ----------------- //
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride("_method"))
app.use(express.static('public'))
app.use(morgan('dev'))
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  })
}))
app.use(passUserToView)

// ---------------- ROUTES ------------------- //
app.get('/', authCtrl.home)
app.get('/auth/signup', authCtrl.showSignUpForm)
app.post('/auth/signup', authCtrl.signUp)
app.get('/auth/signin', authCtrl.showSignInForm)
app.post('/auth/signin', authCtrl.signIn)
app.delete('/auth/signout', authCtrl.signOut)
app.get('/dashboard', isSignedIn, authCtrl.showDashboard)
app.get('/*splat',(req,res)=>{
  return res.render('error.ejs',{message:'404 page not found'})

})
// ------------ SERVER LISTENING ------------- //
// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000"

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`)
})
