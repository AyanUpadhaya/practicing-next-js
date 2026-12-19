import { Suspense } from "react";
import Image from "next/image";

const FoodDetails = async ({ params }) => {
  const { id } = await params;
  const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${id}`);
  const data = await res.json();
  const food = data?.data;


  const nutrition = food.approximate_nutrition_per_serving;
  const prices = food.possible_price_in_dhaka;

  
  return (
     <div className="mx-auto max-w-5xl space-y-8 rounded-xl bg-white p-5 sm:p-8">

      {/* Image & Basic Information */}
      <div className="grid gap-6 md:grid-cols-2">
        <Image
          src={food.image_link}
          alt={food.dish_name}
          width={500}
          height={500}
          className="w-full rounded-xl object-cover"
        />

        <div className="space-y-4">
          <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
            {food.category}
          </span>

          <h1 className="text-2xl font-bold text-gray-900">
            {food.dish_name}
          </h1>

          <p className="text-gray-600">{food.cuisine}</p>

          <div className="flex items-center gap-4">
            <span className="text-yellow-500">
              ⭐ {food.rating}/5
            </span>

            <span className="text-xl font-bold">
              ৳{food.price}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-gray-600">
            {food.origin_and_popularity}
          </p>
        </div>
      </div>

      {/* Alternative Names */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Alternative Names</h2>
        <div className="flex flex-wrap gap-2">
          {food.alternative_names?.map((name, index) => (
            <span
              key={index}
              className="rounded-full bg-gray-100 px-3 py-2 text-sm text-gray-700"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Nutrition */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">
          Nutrition Per Serving
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {Object.entries(nutrition || {}).map(([key, value]) => (
            <div key={key} className="rounded-lg bg-gray-50 p-3">
              <p className="text-sm capitalize text-gray-500">
                {key}
              </p>
              <p className="mt-1 font-semibold text-gray-900">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ingredients */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">Main Ingredients</h2>

        <ul className="grid gap-2 sm:grid-cols-2">
          {food.main_ingredients?.map((ingredient, index) => (
            <li key={index} className="flex items-start gap-2 text-gray-700">
              <span className="text-green-600">✓</span>
              {ingredient}
            </li>
          ))}
        </ul>
      </section>

      {/* Price in Dhaka */}
      <section>
        <h2 className="mb-3 text-xl font-semibold">
          Approximate Price in Dhaka
        </h2>

        <div className="grid gap-3 sm:grid-cols-3">
          {Object.entries(prices || {}).map(([key, value]) => (
            <div key={key} className="rounded-lg border p-4">
              <p className="text-sm capitalize text-gray-500">
                {key.replaceAll("_", " ")}
              </p>
              <p className="mt-2 font-bold text-gray-900">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cooking Steps */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Cooking Instructions</h2>

        <ol className="space-y-4">
          {food.cooking_steps?.map((step, index) => (
            <li key={index} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
                {index + 1}
              </span>

              <p className="pt-1 leading-relaxed text-gray-700">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

    </div>
  );
};

const FoodPage = ({ params }) => (
  <Suspense
    fallback={
      <div
        role="status"
        className="w-full flex flex-col items-center justify-center border-4 border-gray-200 rounded-lg py-8 px-4 sm:px-6 lg:px-8"
      >
        Loading details ...
      </div>
    }
  >
    <FoodDetails params={params} />
  </Suspense>
);

export default FoodPage;
