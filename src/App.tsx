import { useState, useMemo } from 'react'
import { Restaurant, FilterState } from './types/restaurant'
import restaurantsData from './data/restaurants.json'
// Temporarily comment out components to test basic rendering
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
// import { Button } from './components/ui/button'
// import { Badge } from './components/ui/badge'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select'
// import { Toggle } from './components/ui/toggle'
// import { Moon, Sun, Search, MapPin, Star, DollarSign } from 'lucide-react'

function App() {
  const [filters, setFilters] = useState<FilterState>({
    cuisine: '',
    price: ''
  })
  const [darkMode, setDarkMode] = useState(false)

  // Simple test to ensure React is rendering
  console.log('App component is rendering')

  const restaurants: Restaurant[] = restaurantsData

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(restaurant => {
      const cuisineMatch = !filters.cuisine || restaurant.cuisine === filters.cuisine
      const priceMatch = !filters.price || restaurant.price === filters.price
      return cuisineMatch && priceMatch
    })
  }, [filters, restaurants])

  const uniqueCuisines = useMemo(() => {
    return Array.from(new Set(restaurants.map(r => r.cuisine))).sort()
  }, [restaurants])

  const uniquePrices = useMemo(() => {
    return Array.from(new Set(restaurants.map(r => r.price))).sort()
  }, [restaurants])

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const clearFilters = () => {
    setFilters({ cuisine: '', price: '' })
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 p-8">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Naz's Food Explorer</h1>
      <p className="text-lg text-gray-600 mb-8">Discover amazing restaurants across New York City</p>
      
      <div className="bg-gray-100 p-6 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4">Filters</h2>
        <div className="flex gap-4 mb-4">
          <select 
            value={filters.cuisine} 
            onChange={(e) => handleFilterChange('cuisine', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Cuisines</option>
            {uniqueCuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
          
          <select 
            value={filters.price} 
            onChange={(e) => handleFilterChange('price', e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md"
          >
            <option value="">All Prices</option>
            {uniquePrices.map(price => (
              <option key={price} value={price}>{price}</option>
            ))}
          </select>
          
          <button 
            onClick={clearFilters}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Clear Filters
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <h2 className="text-2xl font-semibold mb-2">
          {filteredRestaurants.length} Restaurant{filteredRestaurants.length !== 1 ? 's' : ''} Found
        </h2>
        <p className="text-gray-600">
          {filters.cuisine && `Filtered by ${filters.cuisine} cuisine`}
          {filters.cuisine && filters.price && ' • '}
          {filters.price && `$${filters.price.length} price range`}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRestaurants.map(restaurant => (
          <div key={restaurant.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{restaurant.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">{restaurant.cuisine}</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">{restaurant.price}</span>
            </div>
            <div className="text-sm text-gray-600 mb-2">
              ⭐ {restaurant.rating} ({restaurant.reviews.toLocaleString()} reviews)
            </div>
            <div className="text-sm text-gray-600 mb-2">
              📍 {restaurant.neighborhood}
            </div>
            <div className="flex flex-wrap gap-1">
              {restaurant.vibe.map((vibe, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                  {vibe.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {filteredRestaurants.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No restaurants found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your filters to see more results.</p>
          <button 
            onClick={clearFilters}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}


export default App
