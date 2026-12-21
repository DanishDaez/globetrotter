const Listing = require("../models/listing")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const demoListings = require("../init/demo-listings")
const ExpressError = require("../utils/ExpressError")

module.exports.index = async (req, res) => {
    const demoMode = req.app.locals.demoMode
    const allListings = demoMode ? demoListings : await Listing.find({});
    const categories = demoMode
        ? [...new Set(demoListings.map(listing => listing.category))]
        : Listing.schema.path('category').enumValues;
    res.render("listings/index.ejs", { page: "explore", allListings, categories });
}

 module.exports.renderNewForm = (req, res)=>{
    res.render("listings/new.ejs")
}

module.exports.showListing = async (req, res)=>{
    let {id} = req.params;
    const demoMode = req.app.locals.demoMode
    const listing = demoMode
        ? demoListings.find(stay => stay._id === id)
        : await Listing.findById(id).populate({path: "reviews", populate:{path: "author"}}).populate("owner")
    if(!listing){
       if (demoMode) throw new ExpressError(404, "The listing does not exist.")
       req.flash("error", "The listing does not exist.")
       return res.redirect("/listings")
    }
    res.render("listings/show.ejs",{listing})
}

module.exports.createListing = async (req, res, next) => {
    try {
        const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });
        let response = await geocodingClient.forwardGeocode({
            query: req.body.listing.location,
            limit: 1
        }).send();

        let url = req.file.path;
        let filename = req.file.filename;
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = { url, filename };
        newListing.geometry = response.body.features[0].geometry;
        newListing.category = req.body.listing.category

        let savedListing = await newListing.save();
        console.log("Saved Listing:", savedListing);

        req.flash("success", "New listing added");
        res.redirect("/listings");
    } catch (error) {
        console.error("Error creating listing:", error);
        next(error);
    }
};

   module.exports.renderEditForm = async(req, res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    if(!listing){
       req.flash("error", "The listing does not exist.")
       res.redirect("/listings")
    }
    let originalImageUrl = listing.image.url
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs", {listing, originalImageUrl})
}

module.exports.updateListing = async(req, res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing})
    if(typeof req.file !== "undefined"){
        let url = req.file.path
        let filename = req.file.filename
        listing.image = {url, filename}
        await listing.save()
    }
    
    req.flash("success", "Listing Updated!")
    res.redirect(`/listings/${id}`)
}

module.exports.destroyListing = async(req, res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id)
    console.log(deletedListing)
    req.flash("success", "Listing Deleted!")
    res.redirect("/listings")
}
