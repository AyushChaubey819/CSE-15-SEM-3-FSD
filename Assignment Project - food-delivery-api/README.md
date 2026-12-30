# Online Food Delivery API

## Run
1. `npm install`
2. Start MongoDB, then copy `.env.example` to `.env`
3. `npm start`

## Sample request bodies (Postman, raw JSON)
POST /api/foods
`{"itemName":"Paneer Pizza","category":"Pizza","price":249,"availableQuantity":10,"description":"Cheesy"}`

POST /api/cart
`{"userName":"rahul","foodId":"<food _id>","quantity":2}`

POST /api/orders (orders the user's cart; or add an "items" array of foodId and quantity)
`{"userName":"rahul","deliveryAddress":"12 MG Road"}`

PUT /api/orders/:id/status
`{"orderStatus":"Out for Delivery"}`
