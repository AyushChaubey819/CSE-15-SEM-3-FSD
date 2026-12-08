
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL schema
const schema = buildSchema(`
  type Query {
    hello: String
    student: Student
  }

  type Student {
    id: Int
    name: String
    age: Int
  }
`);

// Define data
const root = {
  hello: () => 'Hello GraphQL!',
  student: () => ({
    id: 1,
    name: 'Rahul',
    age: 21
  })
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000/graphql');
});
