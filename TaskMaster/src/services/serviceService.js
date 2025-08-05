import apiService from './apiService';

class ServiceService {
  // Get services based on category (niche)
  async getServicesByCategory(category) {
    try {
      // First try the real API
      const response = await apiService.get(`/services/category/${category}`);
      return response;
    } catch (error) {
      console.error('API Error, falling back to dev mode:', error);
      // Fallback to development mode
      return this.getServicesByCategory_Dev(category);
    }
  }

  // Get all available services
  async getAllServices() {
    try {
      // First try the real API
      const response = await apiService.get('/services');
      return response;
    } catch (error) {
      console.error('API Error, falling back to dev mode:', error);
      // Fallback to development mode
      return this.getAllServices_Dev();
    }
  }

  // Development mode - return mock service data
  getServicesByCategory_Dev(category) {
    const serviceData = {
      Electrician: [
        {
          id: 1,
          name: "Switch Installation",
          description: "Installation of new electrical switches",
          basePrice: 150,
          category: "Switches & Sockets",
          subcategory: "Installation",
          timeEstimate: "30 minutes",
          materials: "Switch, wires, screws"
        },
        {
          id: 2,
          name: "Switch Repair",
          description: "Repair of faulty electrical switches",
          basePrice: 100,
          category: "Switches & Sockets",
          subcategory: "Repair",
          timeEstimate: "20 minutes",
          materials: "Replacement parts if needed"
        },
        {
          id: 3,
          name: "Fan Installation",
          description: "Complete ceiling fan installation",
          basePrice: 300,
          category: "Fan Services",
          subcategory: "Installation",
          timeEstimate: "1 hour",
          materials: "Mounting bracket, screws"
        },
        {
          id: 4,
          name: "Fan Repair",
          description: "Repair and maintenance of ceiling fans",
          basePrice: 200,
          category: "Fan Services",
          subcategory: "Repair",
          timeEstimate: "45 minutes",
          materials: "Replacement parts if needed"
        },
        {
          id: 5,
          name: "Light Fixture Installation",
          description: "Installation of wall or ceiling lights",
          basePrice: 250,
          category: "Wall/Ceiling Light",
          subcategory: "Installation",
          timeEstimate: "45 minutes",
          materials: "Light fixture, wiring"
        },
        {
          id: 6,
          name: "New House Wiring",
          description: "Complete electrical wiring for new construction",
          basePrice: 5000,
          category: "Wiring",
          subcategory: "New Wiring",
          timeEstimate: "1-3 days",
          materials: "Cables, switches, sockets, MCB"
        }
      ],
      Plumber: [
        {
          id: 1,
          name: "Tap Installation",
          description: "Installation of new taps and mixers",
          basePrice: 200,
          category: "Tap & Mixer",
          subcategory: "Installation",
          timeEstimate: "30 minutes",
          materials: "Tap, connections, sealant"
        },
        {
          id: 2,
          name: "Tap Repair",
          description: "Repair of leaky or faulty taps",
          basePrice: 150,
          category: "Tap & Mixer",
          subcategory: "Repair",
          timeEstimate: "20 minutes",
          materials: "O-rings, washers"
        },
        {
          id: 3,
          name: "Toilet Installation",
          description: "Complete toilet installation and setup",
          basePrice: 800,
          category: "Toilet",
          subcategory: "Installation",
          timeEstimate: "2 hours",
          materials: "Toilet, connections, sealant"
        },
        {
          id: 4,
          name: "Drainage Unclogging",
          description: "Clear blocked drains and pipes",
          basePrice: 300,
          category: "Drainage & Blockage",
          subcategory: "Unclogging",
          timeEstimate: "1 hour",
          materials: "Drain cleaner, tools"
        },
        {
          id: 5,
          name: "Water Tank Installation",
          description: "Installation of water storage tanks",
          basePrice: 1200,
          category: "Water Tank & Motor",
          subcategory: "Installation",
          timeEstimate: "3 hours",
          materials: "Tank, pipes, fittings"
        }
      ],
      Cleaner: [
        {
          id: 1,
          name: "Royal Cleaning Package",
          description: "Complete house deep cleaning service",
          basePrice: 2000,
          category: "Packages",
          subcategory: "Royal",
          timeEstimate: "4-6 hours",
          materials: "Professional cleaning supplies"
        },
        {
          id: 2,
          name: "Premium Cleaning Package",
          description: "Comprehensive house cleaning",
          basePrice: 1500,
          category: "Packages",
          subcategory: "Premium",
          timeEstimate: "3-4 hours",
          materials: "Professional cleaning supplies"
        },
        {
          id: 3,
          name: "Basic Cleaning Package",
          description: "Standard house cleaning service",
          basePrice: 800,
          category: "Packages",
          subcategory: "Basic",
          timeEstimate: "2-3 hours",
          materials: "Basic cleaning supplies"
        },
        {
          id: 4,
          name: "Bathroom Deep Cleaning",
          description: "Complete bathroom sanitization",
          basePrice: 500,
          category: "Bathroom Deep Cleaning",
          subcategory: "Full Cleaning",
          timeEstimate: "1-2 hours",
          materials: "Bathroom cleaning chemicals"
        },
        {
          id: 5,
          name: "Sofa Deep Cleaning",
          description: "Professional sofa cleaning and stain removal",
          basePrice: 600,
          category: "Sofa Cleaning",
          subcategory: "Deep Cleaning",
          timeEstimate: "1 hour",
          materials: "Upholstery cleaner, vacuum"
        }
      ],
      Carpenter: [
        {
          id: 1,
          name: "Furniture Repair",
          description: "Repair and restoration of wooden furniture",
          basePrice: 400,
          category: "Furniture Repair",
          subcategory: "Repair",
          timeEstimate: "2-3 hours",
          materials: "Wood glue, screws, sandpaper"
        },
        {
          id: 2,
          name: "Furniture Polishing",
          description: "Professional furniture polishing and finishing",
          basePrice: 300,
          category: "Furniture Repair",
          subcategory: "Polishing",
          timeEstimate: "1-2 hours",
          materials: "Polish, cloth, brushes"
        },
        {
          id: 3,
          name: "Custom Furniture Design",
          description: "Design and planning for custom furniture",
          basePrice: 1000,
          category: "New Furniture",
          subcategory: "Design",
          timeEstimate: "2-4 hours",
          materials: "Design materials, measurements"
        },
        {
          id: 4,
          name: "Custom Furniture Build",
          description: "Building custom furniture from design",
          basePrice: 5000,
          category: "New Furniture",
          subcategory: "Build",
          timeEstimate: "1-3 days",
          materials: "Wood, hardware, tools"
        }
      ],
      Painting: [
        {
          id: 1,
          name: "Interior Wall Painting",
          description: "Interior wall painting with premium paint",
          basePrice: 25, // per sq ft
          category: "Interior",
          subcategory: "Wall Painting",
          timeEstimate: "1-2 days",
          materials: "Paint, brushes, rollers, primer"
        },
        {
          id: 2,
          name: "Ceiling Painting",
          description: "Professional ceiling painting service",
          basePrice: 30, // per sq ft
          category: "Interior",
          subcategory: "Ceiling Painting",
          timeEstimate: "1 day",
          materials: "Paint, brushes, rollers, ladder"
        },
        {
          id: 3,
          name: "Exterior Wall Painting",
          description: "Exterior wall painting with weather-resistant paint",
          basePrice: 35, // per sq ft
          category: "Exterior",
          subcategory: "Wall Painting",
          timeEstimate: "2-3 days",
          materials: "Weather-resistant paint, brushes"
        }
      ],
      AC: [
        {
          id: 1,
          name: "AC Installation",
          description: "Complete AC installation service",
          basePrice: 1500,
          category: "Installation",
          subcategory: "AC installation",
          timeEstimate: "2-3 hours",
          materials: "Mounting bracket, pipes, gas"
        },
        {
          id: 2,
          name: "AC Installation with Rope",
          description: "AC installation at height with rope access",
          basePrice: 2000,
          category: "Installation",
          subcategory: "Installation with Rope",
          timeEstimate: "3-4 hours",
          materials: "Mounting bracket, pipes, gas, safety equipment"
        },
        {
          id: 3,
          name: "AC Deep Cleaning",
          description: "Complete AC deep cleaning service",
          basePrice: 800,
          category: "Cleaning",
          subcategory: "Deep Cleaning",
          timeEstimate: "1-2 hours",
          materials: "Cleaning chemicals, tools"
        },
        {
          id: 4,
          name: "AC Gas Refill",
          description: "AC refrigerant gas refilling service",
          basePrice: 1200,
          category: "Repair & Maintenance",
          subcategory: "AC gas refill",
          timeEstimate: "1 hour",
          materials: "Refrigerant gas"
        },
        {
          id: 5,
          name: "AC Uninstallation",
          description: "Safe AC removal and uninstallation",
          basePrice: 800,
          category: "Uninstallation",
          subcategory: "AC uninstallation",
          timeEstimate: "1-2 hours",
          materials: "Tools, safety equipment"
        }
      ]
    };

    return {
      success: true,
      data: {
        category: category,
        services: serviceData[category] || [],
        totalServices: serviceData[category]?.length || 0
      }
    };
  }

  getAllServices_Dev() {
    const allServices = [];
    const categories = ['Electrician', 'Plumber', 'Cleaner', 'Carpenter', 'Painting', 'AC'];
    
    categories.forEach(category => {
      const categoryData = this.getServicesByCategory_Dev(category);
      if (categoryData.success) {
        allServices.push(...categoryData.data.services.map(service => ({
          ...service,
          categoryName: category
        })));
      }
    });

    return {
      success: true,
      data: {
        services: allServices,
        totalServices: allServices.length,
        categories: categories
      }
    };
  }
}

export default new ServiceService();
