import FoodCard from "@/components/foods/FoodCard";
// import Link from "next/link";
import { Suspense } from "react";

export const metadata = {
  title: "Foods Page",
  description: "Programming hero next js learning app foods page",
};

const FoodList = async () => {
  const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
  const data = await res.json();
  const foods = data?.data || [];

  return (
    <div className="grid grid-cols-3 gap-3">
        {
            foods.map((food) => <FoodCard key={food.id} food={food}/>   )
        }
    </div>
  );
};


const FoodsPage = () => (
  <main className="max-w-7xl mx-auto p-3">
    <Suspense
      fallback={
        <div role="status" className="overflow-x-auto">
          Loading foods...
        </div>
      }
    >
      <FoodList />
    </Suspense>
  </main>
);

export default FoodsPage;