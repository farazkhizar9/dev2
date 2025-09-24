import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
      {/* Text Left */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">Comfortable Chair</h1>
        <p>
          This chair is made with premium wood and soft cushion. Perfect for
          home and office use.
        </p>
        <p className="text-amber-600 font-bold mt-4 text-xl">$120</p>
      </div>

      {/* Picture Right */}
      <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
        <Image
          src="/Gaming Chair.jpeg"   // public folder me chair.jpg rakhna hoga
          alt="Chair"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default Home;
