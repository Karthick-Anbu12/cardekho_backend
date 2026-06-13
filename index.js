const express=require('express')
const mongoose=require('mongoose')
const Car=require('./Cars')
const cors=require('cors')
const app=express()

app.use(express.json())
app.use(cors({
    origin:"https://merry-crepe-5fb96e.netlify.app"
}))
mongoose.connect("mongodb+srv://cardehko:cardehko@cluster0.w56tkhe.mongodb.net/Cardehko?appName=Cluster0").then(()=>{
    console.log("DB Connection successful")

    app.listen(3000,()=>{
        console.log("Server connnected successfully")
    }) 
})
//API to get all car information
app.get('/carinformation',async(req,res)=>{
 const data= await Car.find({})
 res.json(data)
})
function calculateMatchScore(car, filters) {
    let score = 0;
    let totalWeight = 0;
  
    // Price (weight 40)
    if (filters.price) {
      totalWeight += 40;
      if (car.price <= filters.price) {
        score += 40;
      } else {
        // partial match: closer price gets higher score
        score += Math.max(0, 40 * (filters.price / car.price));
      }
    }
  
    // Mileage (weight 30)
    if (filters.mileage) {
      totalWeight += 30;
      if (car.mileage <= filters.mileage) {
        score += 30;
      } else {
        score += Math.max(0, 30 * (filters.mileage / car.mileage));
      }
    }
  
    // Year (weight 20)
    if (filters.year) {
      totalWeight += 20;
      if (car.year === parseInt(filters.year)) {
        score += 20;
      } else {
        // partial: newer cars closer to requested year
        score += Math.max(0, 20 - Math.abs(car.year - filters.year));
      }
    }
  
    // Fuel Type (weight 5)
    if (filters.fuel_type) {
      totalWeight += 5;
      if (car.fuel_type.toLowerCase() === filters.fuel_type.toLowerCase()) {
        score += 5;
      }
    }
  
    // Transmission (weight 5)
    if (filters.transmission) {
      totalWeight += 5;
      if (car.transmission.toLowerCase() === filters.transmission.toLowerCase()) {
        score += 5;
      }
    }
  
    // Normalize to 100
    return totalWeight > 0 ? Math.round((score / totalWeight) * 100) : 0;
  }
  
  // --- Search Endpoint ---
  app.post("/search", async (req, res) => {
    try {
      const filters = req.body;
  
      // Get all cars (you can optimize with query filters if needed)
      let cars = await Car.find({});
  
      // Calculate match score for each car
      cars = cars.map((car) => {
        const matchScore = calculateMatchScore(car, filters);
        return { ...car._doc, matchScore };
      });
  
      // Sort by matchScore descending and return top 5
      cars.sort((a, b) => b.matchScore - a.matchScore);
      const topFive = cars.slice(0, 5);
  
      res.json(topFive);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });
