import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const GQL_URL = import.meta.env.VITE_GRAPHQL_URL || "http://localhost:4000/graphql";

const httpLink = new HttpLink({
  uri: (operation) => `${GQL_URL}?op=${operation.operationName}`,
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
