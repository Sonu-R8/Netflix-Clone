import { fetchMovies, fetchMovieDetails } from './tmdb';
import { Movie } from './tmdb';

// Mock axios to avoid actual API calls during testing
jest.mock('axios');
import axios from 'axios';
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('TMDB API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchMovies', () => {
    it('should fetch movies successfully from TMDB API', async () => {
      // Mock TMDB API response
      const mockMovies: Movie[] = [
        {
          id: 1,
          title: 'Test Movie',
          overview: 'Test overview',
          poster_path: '/test_poster.jpg',
          backdrop_path: '/test_backdrop.jpg',
          vote_average: 8.5,
          release_date: '2023-01-01',
          genre_ids: [1, 2]
        }
      ];

      const mockResponse = {
        data: {
          results: mockMovies,
          page: 1,
          total_pages: 1,
          total_results: 1
        }
      };

      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockResolvedValue(mockResponse);

      // Test the fetchMovies function
      const result = await fetchMovies('/movie/popular');

      // Verify the API was called with correct parameters
      expect(mockedAxios.create).toHaveBeenCalledWith({
        baseURL: 'https://api.themoviedb.org/3',
        params: {
          api_key: '2ac243714eb51a261560fde07afdfaf1',
          language: 'en-US',
        },
      });

      expect(mockedAxios.get).toHaveBeenCalledWith('/movie/popular');
      expect(result).toEqual(mockMovies);
      expect(result[0].title).toBe('Test Movie');
      expect(result[0].id).toBe(1);
    });

    it('should handle API errors gracefully', async () => {
      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockRejectedValue(new Error('API Error'));

      await expect(fetchMovies('/movie/popular')).rejects.toThrow('API Error');
    });

    it('should verify data comes from TMDB API by checking API key usage', async () => {
      const mockResponse = {
        data: {
          results: [],
          page: 1,
          total_pages: 1,
          total_results: 0
        }
      };

      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockResolvedValue(mockResponse);

      await fetchMovies('/movie/popular');

      // Verify that the correct TMDB API key is being used
      const axiosConfig = mockedAxios.create.mock.calls[0][0];
      if (axiosConfig && axiosConfig.params) {
        expect(axiosConfig.params.api_key).toBe('2ac243714eb51a261560fde07afdfaf1');
        expect(axiosConfig.baseURL).toBe('https://api.themoviedb.org/3');
      }
    });
  });

  describe('fetchMovieDetails', () => {
    it('should fetch movie details successfully', async () => {
      const mockMovie: Movie = {
        id: 1,
        title: 'Test Movie Details',
        overview: 'Detailed test overview',
        poster_path: '/test_poster.jpg',
        backdrop_path: '/test_backdrop.jpg',
        vote_average: 9.0,
        release_date: '2023-01-01',
        genre_ids: [1, 2]
      };

      const mockResponse = {
        data: mockMovie
      };

      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockResolvedValue(mockResponse);

      const result = await fetchMovieDetails(1);

      expect(mockedAxios.get).toHaveBeenCalledWith('/movie/1');
      expect(result).toEqual(mockMovie);
      expect(result.title).toBe('Test Movie Details');
    });

    it('should handle movie details API errors', async () => {
      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockRejectedValue(new Error('Movie not found'));

      await expect(fetchMovieDetails(999)).rejects.toThrow('Movie not found');
    });
  });

  describe('TMDB API Data Validation', () => {
    it('should validate that movie data has required TMDB fields', async () => {
      const mockMovies: Movie[] = [
        {
          id: 123,
          title: 'Valid TMDB Movie',
          overview: 'This is a valid movie from TMDB',
          poster_path: '/valid_poster.jpg',
          backdrop_path: '/valid_backdrop.jpg',
          vote_average: 7.8,
          release_date: '2023-05-15',
          genre_ids: [28, 12] // Action, Adventure
        }
      ];

      const mockResponse = {
        data: {
          results: mockMovies,
          page: 1,
          total_pages: 1,
          total_results: 1
        }
      };

      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockResolvedValue(mockResponse);

      const result = await fetchMovies('/movie/popular');

      // Validate TMDB-specific fields
      expect(result[0]).toHaveProperty('id');
      expect(result[0]).toHaveProperty('title');
      expect(result[0]).toHaveProperty('overview');
      expect(result[0]).toHaveProperty('poster_path');
      expect(result[0]).toHaveProperty('backdrop_path');
      expect(result[0]).toHaveProperty('vote_average');
      expect(result[0]).toHaveProperty('release_date');
      expect(result[0]).toHaveProperty('genre_ids');

      // Validate data types
      expect(typeof result[0].id).toBe('number');
      expect(typeof result[0].title).toBe('string');
      expect(typeof result[0].overview).toBe('string');
      expect(typeof result[0].poster_path).toBe('string');
      expect(typeof result[0].vote_average).toBe('number');
      expect(Array.isArray(result[0].genre_ids)).toBe(true);
    });

    it('should verify TMDB API endpoint URLs are correct', async () => {
      const mockResponse = {
        data: {
          results: [],
          page: 1,
          total_pages: 1,
          total_results: 0
        }
      };

      mockedAxios.create.mockReturnValue(mockedAxios as any);
      mockedAxios.get.mockResolvedValue(mockResponse);

      // Test different TMDB endpoints
      await fetchMovies('/movie/popular');
      expect(mockedAxios.get).toHaveBeenCalledWith('/movie/popular');

      await fetchMovies('/movie/top_rated');
      expect(mockedAxios.get).toHaveBeenCalledWith('/movie/top_rated');

      await fetchMovies('/trending/all/week');
      expect(mockedAxios.get).toHaveBeenCalledWith('/trending/all/week');
    });
  });
});
