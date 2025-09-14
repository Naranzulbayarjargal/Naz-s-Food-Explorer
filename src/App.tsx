import { useState, useMemo } from 'react'
import { Restaurant, FilterState } from './types/restaurant'
import restaurantsData from './data/restaurants.json'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { Badge } from './components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select'
import { Toggle } from './components/ui/toggle'
import { Moon, Sun, Search, MapPin, Star, DollarSign } from 'lucide-react'
import RestaurantCard from './components/RestaurantCard'

function App() {
  const [filters, setFilters] = useState<FilterState>({
    cuisine: '',
    price: ''
  })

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


  return (
    <div className="min-h-screen text-neutral-900">
      {/* vibrant gradient wash */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-400 via-yellow-400 to-purple-400" />
        <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b border-white/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
            <div className="h-20 flex items-center justify-between">
              <h1 className="font-brand text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-r from-sky-600 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Naz's Food Explorer
              </h1>
            </div>
            <p className="pb-3 -mt-1 text-base text-neutral-600 dark:text-neutral-300">
              Discover My favorite Restaurants across New York City
            </p>
          </div>
        </header>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Filters
            </CardTitle>
            <CardDescription>
              Narrow down your search to find the perfect restaurant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <Select value={filters.cuisine} onValueChange={(value) => handleFilterChange('cuisine', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Cuisines" />
                  </SelectTrigger>
                  <SelectContent>
                    {uniqueCuisines.map(cuisine => (
                      <SelectItem key={cuisine} value={cuisine}>{cuisine}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex-1 min-w-[200px]">
                <Select value={filters.price} onValueChange={(value) => handleFilterChange('price', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Prices" />
                  </SelectTrigger>
                  <SelectContent>
                    {uniquePrices.map(price => (
                      <SelectItem key={price} value={price}>{price}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">
            {filteredRestaurants.length} Restaurant{filteredRestaurants.length !== 1 ? 's' : ''} Found
          </h2>
          <div className="flex flex-wrap gap-2">
            {filters.cuisine && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                {filters.cuisine}
              </Badge>
            )}
            {filters.price && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <DollarSign className="h-3 w-3" />
                {filters.price}
              </Badge>
            )}
          </div>
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} r={restaurant} />
            ))}
          </ul>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
              <p className="text-slate-600 mb-6">
                Try adjusting your filters to see more results.
              </p>
              <Button onClick={clearFilters}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


export default App
