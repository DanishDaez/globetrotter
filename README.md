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

1. Clone the repository with Git and use Node.js 20.11.1, the version declared in `package.json`.
2. Install the locked dependencies with `npm ci`.
3. Create a local `.env` file with `ATLASDB_URL`, `SECRET`, `MAP_TOKEN`, `CLOUD_NAME`, `CLOUD_API_KEY`, and `CLOUD_API_SECRET`.
4. Run the application with `node app.js`.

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
