import React from "react";

interface Params {
  id: string;
  image: string;
  title: string;
  description: string;
  inStock: true;
}

const ProductDetails = async ({ params }: { params: Params }) => {
  const { id, image, title, description, inStock } = await params;
  return (
    <div>
      <p>{id}</p>
      <p>{title}</p>
      <p>{description}</p>
    </div>
  );
};

export default ProductDetails;
