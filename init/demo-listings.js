// Fictional stays for trying the booking preview without a database.
module.exports = [
    {
        _id: "hallstatt-lake-cabin",
        title: "Lakeside Cabin in Hallstatt",
        description: "Slow mornings by the lake, footpaths into town and a quiet base for exploring the Austrian Alps.",
        location: "Hallstatt",
        country: "Austria",
        category: "Mountains",
        price: 6400,
        image: {
            url: "/images/demo/hallstatt-cabin.jpg",
            alt: "Hallstatt village on an alpine lake in autumn"
        },
        reviews: []
    },
    {
        _id: "lisbon-alfama-apartment",
        title: "Old Town Apartment in Lisbon",
        description: "A sunny apartment for exploring Lisbon on foot, with neighborhood cafés and river viewpoints nearby.",
        location: "Lisbon",
        country: "Portugal",
        category: "Iconic Cities",
        price: 5200,
        image: {
            url: "/images/demo/lisbon-apartment.jpg",
            alt: "Lisbon street lined with buildings and looking out toward the river"
        },
        reviews: []
    },
    {
        _id: "bali-pool-villa",
        title: "Garden Pool Villa in Bali",
        description: "A tropical hideaway with a pool, outdoor seating and shaded space to relax between day trips.",
        location: "Bali",
        country: "Indonesia",
        category: "Amazing Pools",
        price: 8300,
        image: {
            url: "/images/demo/bali-villa.jpg",
            alt: "Aerial view of a Bali resort pool and villas"
        },
        reviews: []
    }
]
