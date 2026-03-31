import Link from "next/link";

/* eslint-disable @next/next/no-img-element */
interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: string;
  images: string;
}

const Products = async () => {
  const res = await fetch("https://dummyjson.com/products");
  const response = await res.json();
  const products: Product[] = response.products;

  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 m-5 ">
        {products.map((product) => (
          <div
            className="p-5 bg-amber-50 text-black rounded-2xl w-64 "
            key={product.id}
          >
            <img
              src={product.images[0]}
              alt={product.description}
              height={200}
            />
            <h4 className="text-2xl line-clamp-1">{product.title} </h4>
            <h6 className="text-gray-600 line-clamp-2">
              {product.description}
            </h6>
            <p className="text-amber-500"> category : {product.category}</p>
            <p>${product.price}</p>
            <Link href={`products/${product.id}`}>
              <button className="bg-amber-500 rounded-xl p-2 text-white mt-5 cursor-pointer hover:bg-amber-400">
                Show Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default Products;
