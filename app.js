require("dotenv").config()

const express = require("express")
const path = require("path")
const ejsMate = require("ejs-mate")
const ExpressError = require("./utils/ExpressError")
const wrapAsync = require("./utils/wrapAsync")
const getIconForCategory = require("./utils/categoryIcons")

const app = express()
const demoMode = process.env.DEMO_MODE === "true"

app.locals.demoMode = demoMode
app.locals.getIconForCategory = getIconForCategory
app.locals.success = []
app.locals.error = []
app.locals.currUser = null

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.engine("ejs", ejsMate)
app.use(express.static(path.join(__dirname, "public")))
app.get("/", (req, res) => res.redirect("/listings"))

if (demoMode) {
    const { index, showListing } = require("./controllers/listings")
    app.get("/listings", wrapAsync(index))
    app.get("/listings/:id", wrapAsync(showListing))
} else {
    const mongoose = require("mongoose")
    const session = require("express-session")
    const MongoStore = require("connect-mongo")
    const flash = require("connect-flash")
    const passport = require("passport")
    const LocalStrategy = require("passport-local")
    const User = require("./models/user")

    const { ATLASDB_URL, SECRET } = process.env
    if (!ATLASDB_URL || !SECRET) {
        throw new Error("Set ATLASDB_URL and SECRET, or enable DEMO_MODE=true.")
    }

    let connection
    app.use(wrapAsync(async (req, res, next) => {
        connection ??= mongoose.connect(ATLASDB_URL).catch(error => {
            connection = undefined
            throw error
        })
        await connection
        next()
    }))

    const store = MongoStore.create({
        mongoUrl: ATLASDB_URL,
        crypto: { secret: SECRET },
        touchAfter: 24 * 3600
    })
    store.on("error", error => console.error("MongoDB session store error", error))

    app.use(express.urlencoded({ extended: true }))
    app.use(require("method-override")("_method"))
    app.use(session({
        store,
        secret: SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true
        }
    }))
    app.use(flash())
    app.use(passport.initialize())
    app.use(passport.session())

    passport.use(new LocalStrategy(User.authenticate()))
    passport.serializeUser(User.serializeUser())
    passport.deserializeUser(User.deserializeUser())

    app.use((req, res, next) => {
        res.locals.success = req.flash("success")
        res.locals.error = req.flash("error")
        res.locals.currUser = req.user
        next()
    })

    app.use("/listings", require("./routes/listing"))
    app.use("/listings/:id/reviews", require("./routes/review"))
    app.use("/", require("./routes/user"))
}

app.all("*", (req, res, next) => next(new ExpressError(404, "Page not found.")))

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    const status = err.statusCode || 500
    if (status >= 500) console.error(err)
    res.status(status).render("error.ejs", {
        message: status >= 500 ? "Something went wrong." : err.message
    })
})

if (require.main === module && !process.env.VERCEL) {
    const port = Number(process.env.PORT || 8080)
    app.listen(port, () => console.log(`Listening on port ${port}`))
}

module.exports = app
