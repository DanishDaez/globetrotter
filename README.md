# Globetrotter - Travel Accommodation Platform

Globetrotter is a full-stack web application inspired by Airbnb, allowing users to list, browse, and review travel accommodations.



## Features

- User authentication and authorization
- CRUD operations for property listings
- Image upload functionality
- Interactive map integration using Mapbox
- Review and rating system
- Responsive design for mobile and desktop
- Server-side rendering with EJS templating
- RESTful API architecture
- MongoDB database integration with Mongoose ODM
- Demo stays with stock photos and a booking preview for dates, guest count and estimated cost

## Future features 

- Media queries for better responsiveness overall devices
- Search filter based on country

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Bootstrap
- Mapbox API
- Cloudinary
- Passport.js

## Setup and Installation

1. Clone the repository with Git and use Node.js 24.
2. Install the locked dependencies with `npm ci`.
3. Create a local `.env` file with `ATLASDB_URL`, `SECRET`, `MAP_TOKEN`, `CLOUD_NAME`, `CLOUD_API_KEY`, and `CLOUD_API_SECRET`.
4. Run `npm start` and open http://localhost:8080.

For a demo with sample stays, set `DEMO_MODE=true` in `.env` and run `npm start`. The demo works without service credentials. Booking previews show estimates only.

## Deploy to Vercel

1. Import [DanishDaez/globetrotter](https://github.com/DanishDaez/globetrotter) in [Vercel](https://vercel.com/new). Use the repository root and the Express preset.
2. For a demo deployment, add `DEMO_MODE=true` in **Environment Variables**. For the full app, leave demo mode off and add the six environment variables from local setup. Use a MongoDB instance reachable from Vercel.
3. Deploy and open the deployment URL. The home route redirects to the listings page.

## Demo photo credits

The images are illustrative and provided under the [Pexels license](https://www.pexels.com/license/).

- [Hallstatt lakeside view](https://www.pexels.com/photo/picturesque-hallstatt-autumn-lakeside-view-29298927/)
- [Lisbon street view](https://www.pexels.com/photo/street-view-of-lisbon-with-perspective-to-river-36583157/)
- [Bali resort pool and villas](https://www.pexels.com/photo/aerial-view-of-bali-resort-pool-and-villas-35068661/)
- [Manarola on the Explore page](https://www.pexels.com/photo/panorama-of-a-seaside-town-with-colorful-houses-on-hills-manarola-italy-18075448/)

## REST API and validation

The [listing routes](routes/listing.js) handle creating and updating listings. Both use the same [Joi listing schema](schema.js), which checks required fields, the price, and the allowed categories.

## Testing and continuous integration

Run `npm test` to check valid and invalid listing submissions. These unit tests call the schema directly and do not require MongoDB, Mapbox, or Cloudinary credentials.

The [GitHub Actions workflow](.github/workflows/listing-validation.yml) installs the locked dependencies and runs the tests on pull requests to `main` and pushes to `main`.

## Project Structure
├── controllers/
├── models/
├── public/
│ ├── css/
│ ├── js/
├── routes/
├── views/
│ ├── includes/
│ ├── layouts/
│ ├── listings/
│ ├── users/
├── app.js
├── middleware.js
└── package.json

## Note

This project was developed by following along with a web development course. While the code structure and functionality were guided by the course, I implemented the project independently, gaining hands-on experience with the technologies and concepts involved.

## Contributing

Contributions, issues, and feature requests are welcome. Feel free to check [issues page](https://github.com/DanishDaez/globetrotter/issues) if you want to contribute.

## License

This project is licensed under the ISC License.
