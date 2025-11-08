/**
 * Service layer for car modifications data
 * Follows Single Responsibility Principle - handles only data operations
 * Follows Dependency Inversion - provides abstraction for data access
 */

const MOCK_MODIFICATIONS = [
  {
    id: 1,
    name: 'Performance Tuning',
    description: 'ECU remapping and engine optimization for maximum power',
    category: 'performance',
    icon: '⚡',
    features: ['ECU Remapping', 'Turbo Upgrades', 'Exhaust Systems']
  },
  {
    id: 2,
    name: 'Body Styling',
    description: 'Custom body kits, wraps, and aerodynamic enhancements',
    category: 'cosmetic',
    icon: '🎨',
    features: ['Body Kits', 'Carbon Fiber Parts', 'Custom Wraps']
  },
  {
    id: 3,
    name: 'Interior Upgrades',
    description: 'Premium interiors with custom upholstery and tech',
    category: 'interior',
    icon: '💺',
    features: ['Custom Seats', 'Audio Systems', 'Dashboard Upgrades']
  },
  {
    id: 4,
    name: 'Suspension & Wheels',
    description: 'Lowering kits, coilovers, and premium wheel packages',
    category: 'handling',
    icon: '🛞',
    features: ['Coilover Systems', 'Wheel Packages', 'Brake Upgrades']
  },
  {
    id: 5,
    name: 'Lighting Systems',
    description: 'Advanced LED and adaptive lighting solutions',
    category: 'cosmetic',
    icon: '💡',
    features: ['LED Conversions', 'Angel Eyes', 'Fog Lights']
  },
  {
    id: 6,
    name: 'Sound Systems',
    description: 'High-end audio upgrades for audiophiles',
    category: 'interior',
    icon: '🔊',
    features: ['Subwoofers', 'Amplifiers', 'Sound Deadening']
  }
];

const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'BMW M3 E46 Full Build',
    description: 'Complete performance and aesthetic transformation',
    image: '/api/placeholder/600/400',
    modifications: ['Performance Tuning', 'Body Styling', 'Suspension & Wheels'],
    year: 2024
  },
  {
    id: 2,
    title: 'Audi RS5 Stage 2',
    description: 'Aggressive tuning and carbon fiber upgrades',
    image: '/api/placeholder/600/400',
    modifications: ['Performance Tuning', 'Body Styling'],
    year: 2024
  },
  {
    id: 3,
    title: 'Mercedes AMG Interior Overhaul',
    description: 'Luxury interior transformation',
    image: '/api/placeholder/600/400',
    modifications: ['Interior Upgrades', 'Sound Systems'],
    year: 2023
  }
];

/**
 * Fetches all available modification services
 * @returns {Promise<Array>} Array of modification objects
 */
export const getModifications = async () => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_MODIFICATIONS), 300);
  });
};

/**
 * Fetches modification by ID
 * @param {number} id - Modification ID
 * @returns {Promise<Object>} Modification object
 */
export const getModificationById = async (id) => {
  return new Promise((resolve) => {
    const modification = MOCK_MODIFICATIONS.find(mod => mod.id === id);
    setTimeout(() => resolve(modification || null), 200);
  });
};

/**
 * Fetches modifications by category
 * @param {string} category - Category filter
 * @returns {Promise<Array>} Array of modification objects
 */
export const getModificationsByCategory = async (category) => {
  return new Promise((resolve) => {
    const filtered = MOCK_MODIFICATIONS.filter(mod => mod.category === category);
    setTimeout(() => resolve(filtered), 200);
  });
};

/**
 * Fetches featured projects
 * @returns {Promise<Array>} Array of project objects
 */
export const getFeaturedProjects = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_PROJECTS), 300);
  });
};

