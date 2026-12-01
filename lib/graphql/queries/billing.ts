// Plain string, not gql: it is sent from a server component by publicQuery().
export const PUBLIC_CREDIT_PACKAGES = /* GraphQL */ `
  query PublicCreditPackages {
    creditPackages {
      id
      name
      credits
      priceCents
      pricePerCredit
      savingsPercent
      isPopular
    }
  }
`;
