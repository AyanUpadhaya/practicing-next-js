import Image from "next/image";
import Link from "next/link";

const FoodCard = ({ food }) => {
  const imageLink =
    typeof food.image_link === "string" ? food.image_link.trim() : "";

  return (
    <div
      className="overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-xl "
    >
      {imageLink && (
        <Image
          className="h-48 w-full object-cover"
          src={imageLink}
          alt={food.dish_name}
          width={300}
          height={300}
        />
      )}

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            {food.category}
          </span>

          <span className="text-sm text-yellow-500">
            ⭐ {food.rating}/5
          </span>
        </div>

        <Link href={`/foods/${food.id}`} className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-gray-700">
          {food.dish_name}
        </Link>

        <p className="text-sm text-gray-500">
          {food.cuisine}
        </p>

        <div className="flex items-center justify-between border-t pt-3">
          <span className="text-lg font-bold text-gray-900">
            ৳{food.price}
          </span>

          <span className="text-sm text-gray-500">
            {food.approximate_nutrition_per_serving?.calories}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
