// Mock data for villas and bookings
const mockVillas = [{
  id: 1,
  name: "Beachfront Paradise Villa",
  location: "Malibu, California",
  price: 450,
  image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 4,
  bathrooms: 3,
  capacity: 8,
  amenities: ["wifi", "pool", "beach-access", "kitchen"],
  rating: 4.9
}, {
  id: 2,
  name: "Mountain View Retreat",
  location: "Aspen, Colorado",
  price: 380,
  image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 3,
  bathrooms: 2,
  capacity: 6,
  amenities: ["wifi", "fireplace", "hot-tub"],
  rating: 4.8
}, {
  id: 3,
  name: "Luxury Downtown Penthouse",
  location: "New York City, NY",
  price: 650,
  image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 2,
  bathrooms: 2,
  capacity: 4,
  amenities: ["wifi", "gym", "concierge"],
  rating: 4.7
}, {
  id: 4,
  name: "Tropical Island Bungalow",
  location: "Maui, Hawaii",
  price: 520,
  image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 2,
  bathrooms: 1,
  capacity: 4,
  amenities: ["wifi", "beach-access", "outdoor-shower"],
  rating: 4.9
}, {
  id: 5,
  name: "Rustic Countryside Farmhouse",
  location: "Tuscany, Italy",
  price: 290,
  image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 5,
  bathrooms: 3,
  capacity: 10,
  amenities: ["wifi", "pool", "vineyard"],
  rating: 4.8
}, {
  id: 6,
  name: "Modern Desert Oasis",
  location: "Palm Springs, California",
  price: 340,
  image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
  bedrooms: 3,
  bathrooms: 2,
  capacity: 6,
  amenities: ["wifi", "pool", "hot-tub"],
  rating: 4.7
}];

// Create bookings with initial data
const mockBookings = [{
  id: 101,
  villa: mockVillas[0],
  checkIn: "2023-08-15",
  checkOut: "2023-08-20",
  guests: 4,
  totalPrice: 2250 // 5 nights * $450
}, {
  id: 102,
  villa: mockVillas[2],
  checkIn: "2023-09-10",
  checkOut: "2023-09-15",
  guests: 2,
  totalPrice: 3250 // 5 nights * $650
}];


// Customer Profile Data
const customerProfile = {
  id: 1,
  displayName: "Kylian Mbappe",
  email: "mbappe-madrid@email.com",
  password: "********", // Hidden for security
  role: "Customer",
  accountCreationDate: "2023-01-15",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=b6e3f4&clothesColor=3c4858&eyebrowType=default&eyeType=happy&facialHairType=blank&hairColor=724133&hatColor=ff488e&mouthType=smile&skinColor=fdbcb4&topType=shortHairDreads01"
};