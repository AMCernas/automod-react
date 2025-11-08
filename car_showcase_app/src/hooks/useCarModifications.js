/**
 * Custom hook for car modifications data
 * Follows Single Responsibility Principle - handles only modifications logic
 * Follows DRY principle - reusable across components
 */

import { useState, useEffect } from 'react';
import { getModifications, getModificationsByCategory } from '../services/modificationsService';

/**
 * Custom hook for fetching and managing car modifications
 * @param {string|null} category - Optional category filter
 * @returns {Object} { modifications, loading, error, refetch }
 */
export const useCarModifications = (category = null) => {
  const [modifications, setModifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchModifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = category 
        ? await getModificationsByCategory(category)
        : await getModifications();
      setModifications(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch modifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return {
    modifications,
    loading,
    error,
    refetch: fetchModifications
  };
};

