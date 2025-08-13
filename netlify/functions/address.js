// We use the @faker-js/faker library, the JavaScript equivalent of smartfaker.
import { faker } from '@faker-js/faker';

// This is the standard structure for a Netlify Function.
// It must export a 'handler' function.
export const handler = async (event, context) => {
  
  // 1. Generate the fake address data.
  const address = {
    street_address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zip_code: faker.location.zipCode(),
    country: faker.location.country(),
  };

  // 2. Return a response object that API Gateway understands.
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*", // Allows requests from any origin.
    },
    body: JSON.stringify(address),
  };
};