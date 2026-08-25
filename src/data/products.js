const products = [
  {
    id: 1,
    name: "Brahma Kamal",
    scientificName: "Saussurea obvallata",
    price: 699,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Flower_plant.jpg?width=600",
    description:
      "A legendary Himalayan flowering plant known for its spectacular white flowers that bloom at night. It is associated with the Himalayan regions of India and is highly valued by plant enthusiasts.",
    foundIn:
      "Himalayas, especially Uttarakhand, Himachal Pradesh, Sikkim, and Arunachal Pradesh",
    growthTime: "1–3 years to reach flowering size",
    plantType: "Himalayan Perennial",
    sunlight: "Partial sunlight",
    water: "Moderate; well-drained soil",
    height: "30–90 cm",
    difficulty: "Moderate",
    uses: "Ornamental gardening, collector plant, cultural significance",
  },

  {
    id: 2,
    name: "Neela",
    scientificName: "Strobilanthes kunthiana",
    price: 899,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Flower_original.jpg?width=600",
    description:
      "A remarkable flowering plant famous for covering parts of the Western Ghats with blue-purple flowers during its flowering cycle.",
    foundIn: "Western Ghats, particularly Kerala, Karnataka, and Tamil Nadu",
    growthTime: "Around 12 years for its famous mass flowering cycle",
    plantType: "Mountain Shrub",
    sunlight: "Partial to full sunlight",
    water: "Moderate",
    height: "30–90 cm",
    difficulty: "Advanced",
    uses: "Native plant collections and ecological gardens",
  },

  {
    id: 3,
    name: "Kadamba",
    scientificName: "Neolamarckia cadamba",
    price: 549,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Neolamarckia_Cadamba_Flower_in_tree.jpg?width=600",
    description:
      "A fast-growing Indian tree famous for its round clusters of fragrant golden-orange flowers and broad tropical canopy.",
    foundIn:
      "Eastern and northeastern India, Western Ghats, and other tropical regions",
    growthTime: "2–4 years for substantial growth",
    plantType: "Tropical Tree",
    sunlight: "Full sunlight",
    water: "Moderate to high",
    height: "20–30 m",
    difficulty: "Easy",
    uses: "Landscaping, shade, ecological restoration",
  },

  {
    id: 4,
    name: "Palash",
    scientificName: "Butea monosperma",
    price: 449,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Red_flower_tree.jpg?width=600",
    description:
      "Known as the Flame of the Forest, this Indian native tree produces brilliant orange-red flowers that transform dry forests during flowering season.",
    foundIn: "Central, eastern, northern, and western India",
    growthTime: "3–5 years",
    plantType: "Deciduous Tree",
    sunlight: "Full sunlight",
    water: "Low to moderate",
    height: "10–15 m",
    difficulty: "Easy",
    uses: "Native gardens, traditional dyes, landscaping",
  },

  {
    id: 5,
    name: "Indian Coral Tree",
    scientificName: "Erythrina variegata",
    price: 499,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Flowering_tree1.jpg?width=600",
    description:
      "A striking Indian tree with bright coral-red flowers and distinctive foliage. It is often used as an ornamental and shade tree.",
    foundIn: "Coastal India and tropical regions",
    growthTime: "2–4 years",
    plantType: "Flowering Tree",
    sunlight: "Full sunlight",
    water: "Moderate",
    height: "10–20 m",
    difficulty: "Easy",
    uses: "Ornamental planting, shade, traditional landscapes",
  },

  {
    id: 6,
    name: "Indian Cork Tree",
    scientificName: "Millingtonia hortensis",
    price: 599,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tree_with_Flowers_and_Fruits.jpg?width=600",
    description:
      "A tall Indian flowering tree producing delicate white fragrant flowers, particularly attractive during the evening.",
    foundIn: "Central and southern India",
    growthTime: "3–5 years",
    plantType: "Flowering Tree",
    sunlight: "Full sunlight",
    water: "Moderate",
    height: "15–25 m",
    difficulty: "Moderate",
    uses: "Avenues, gardens, fragrant landscapes",
  },

  {
    id: 7,
    name: "Indian Screw Tree",
    scientificName: "Helicteres isora",
    price: 399,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tropical_plant_type.jpg?width=600",
    description:
      "A fascinating native Indian shrub known for its unusual twisted, screw-shaped fruits.",
    foundIn: "Central and southern India",
    growthTime: "1–3 years",
    plantType: "Native Shrub",
    sunlight: "Full to partial sunlight",
    water: "Moderate",
    height: "3–8 m",
    difficulty: "Moderate",
    uses: "Native gardens, educational collections, traditional uses",
  },

  {
    id: 8,
    name: "Butterfly Pea",
    scientificName: "Clitoria ternatea",
    price: 199,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Plant_with_first_flower.jpg?width=600",
    description:
      "A beautiful Indian climbing plant with vivid blue flowers. Its flowers are also famous for producing naturally blue herbal infusions.",
    foundIn: "Throughout tropical India",
    growthTime: "3–6 months",
    plantType: "Climbing Vine",
    sunlight: "Full sunlight",
    water: "Moderate",
    height: "1–3 m vine",
    difficulty: "Easy",
    uses: "Gardens, herbal drinks, natural coloring, trellises",
  },

  {
    id: 9,
    name: "Indian Ghost Orchid",
    scientificName: "Dendrophylax falcata",
    price: 1499,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Orchid_Flower.jpg?width=600",
    description:
      "A rare Indian epiphytic orchid with unusual flowers and a fascinating root-based growth habit. It is particularly attractive to orchid collectors.",
    foundIn: "Forest regions of northeastern and eastern India",
    growthTime: "Several years to mature",
    plantType: "Epiphytic Orchid",
    sunlight: "Filtered light",
    water: "High humidity with good airflow",
    height: "20–50 cm",
    difficulty: "Advanced",
    uses: "Orchid collections and specialist gardens",
  },

  {
    id: 10,
    name: "Cobra Lily",
    scientificName: "Arisaema triphyllum",
    price: 799,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/A_Flower_Plant.jpg?width=600",
    description:
      "An unusual woodland plant with a dramatic hooded flower structure. Indian Arisaema species are especially interesting for native-plant collectors.",
    foundIn: "Himalayan forests and northeastern India",
    growthTime: "2–4 years",
    plantType: "Forest Perennial",
    sunlight: "Partial shade",
    water: "Moderate to high",
    height: "30–80 cm",
    difficulty: "Advanced",
    uses: "Shade gardens and native plant collections",
  },

  {
    id: 11,
    name: "Indian Pitcher Plant",
    scientificName: "Nepenthes khasiana",
    price: 1299,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Flower_Plant_image.jpg?width=600",
    description:
      "India's famous native pitcher plant, producing fascinating insect-trapping pitchers. It is one of the most unusual carnivorous plants associated with India.",
    foundIn: "Meghalaya, especially the Khasi and Jaintia Hills",
    growthTime: "2–4 years",
    plantType: "Carnivorous Plant",
    sunlight: "Bright filtered light",
    water: "High humidity",
    height: "30–150 cm",
    difficulty: "Advanced",
    uses: "Collector plant, terrariums, botanical collections",
  },

  {
    id: 12,
    name: "Malabar Nut",
    scientificName: "Justicia adhatoda",
    price: 299,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Flower_in_the_plant.jpg?width=600",
    description:
      "A medicinal shrub native to the Indian subcontinent, recognizable by its white flowers and lance-shaped leaves.",
    foundIn: "Himalayan foothills and tropical/subtropical India",
    growthTime: "1–2 years",
    plantType: "Medicinal Shrub",
    sunlight: "Full to partial sunlight",
    water: "Moderate",
    height: "1–3 m",
    difficulty: "Easy",
    uses: "Traditional herbal gardens and landscaping",
  },
];

export function GetProducts() {
  return products;
}

export function GetProductById(id) {
  return products.find((p) => p.id === Number(id));
}
