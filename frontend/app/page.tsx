// Fetch properties from backend
async function getProperties() {
  try {
    // Use the env variable for backend URL
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/properties?page=1&limit=9`,
      { cache: "no-store" } // server-side fetch, always get fresh data
    );

    if (!res.ok) throw new Error("API failed");

    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return { properties: [] }; // fallback empty array
  }
}

export default async function Home() {
  // Fetch data
  const data = await getProperties();
  const properties = data.properties || [];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Properties for Sale
      </h1>

      <p className="text-center text-sm text-gray-500 mb-6">
        Total properties: {properties.length}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {properties.map((item: any) => (
          <div key={item._id} className="bg-white rounded shadow p-4">
            
              <img
                src={item.photos?.[0] || "/images/placeholder.jpg"}
                alt={item.title}
                className="h-48 w-full object-cover rounded"
              />
            <h2 className="text-lg font-semibold mt-3">{item.title}</h2>
            <p className="text-gray-600">
              {item.bedrooms} Bedrooms · {item.size}
            </p>
            <p className="text-blue-600 font-bold mt-2">₹ {item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
