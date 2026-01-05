const priceFormat = (price: number) => {
  
    const formatedPrice = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(price);

  return formatedPrice;
};

export default priceFormat;
