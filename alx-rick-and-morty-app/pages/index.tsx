import { useQuery } from "@apollo/client"
import { GET_EPISODES } from "@/graphql/queries"
import { Episode, EpisodesResponse } from "@/interfaces"
import EpisodeCard from "@/components/common/EpisodeCard"
import { useEffect, useState } from "react"

const Home: React.FC = () => {
  const [page, setPage] = useState<number>(1)
  const { loading, error, data, refetch } = useQuery<EpisodesResponse>(GET_EPISODES, {
    variables: {
      page: page
    }
  })

  useEffect(() => {
    refetch()
  }, [page, refetch])

  if (loading) return <h1 className="text-center p-8">Loading...</h1>
  if (error) return <h1 className="text-center p-8 text-red-500">Error: {error.message}</h1>

  const results = data?.episodes.results || []
  const info = data?.episodes.info

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#A3D5E0] to-[#F4F4F4] text-gray-800">
      {/* Header */}
      <header className="bg-[#4CA1AF] text-white py-6 text-center shadow-md">
        <h1 className="text-4xl font-bold tracking-wide">Rick and Morty Episodes</h1>
        <p className="mt-2 text-lg italic">Explore the multiverse of adventures!</p>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((episode: Episode) => (
            <EpisodeCard
              key={episode.id}
              id={episode.id}
              name={episode.name}
              air_date={episode.air_date}
              episode={episode.episode}
            />
          ))}
        </div>

        {/* Pagination Buttons */}
        <div className="flex justify-between items-center mt-6">
          <button 
            onClick={() => setPage(prev => prev > 1 ? prev - 1 : 1)}
            className="bg-[#45B69C] text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-[#3D9B80] transition duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={page === 1}
          >
            Previous
          </button>
          
          <div className="text-center">
            <span className="font-semibold text-gray-700">Page {page} of {info?.pages || 1}</span>
            <p className="text-sm text-gray-600">Total Episodes: {info?.count || 0}</p>
          </div>
          
          <button 
            onClick={() => setPage(prev => prev < (info?.pages || 1) ? prev + 1 : prev)}
            className="bg-[#45B69C] text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:bg-[#3D9B80] transition duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={page === info?.pages}
          >
            Next
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#4CA1AF] text-white py-4 text-center shadow-md">
        <p>&copy; 2024 Rick and Morty Fan Page</p>
      </footer>
    </div>
  )
}

export default Home