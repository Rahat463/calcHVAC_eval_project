/**
 * Custom hook to load and parse XML building data
 */

import { useState, useEffect } from 'react';
import { parseXMLWithSpaces } from '../utils/xmlParser';

/**
 * Hook to fetch and parse XML file
 * @param {string} xmlPath - Path to XML file
 * @returns {{surfaces: Array, spaces: Array, loading: boolean, error: string|null}}
 */
export function useXMLParser(xmlPath = '/sample_input.xml') {
  const [surfaces, setSurfaces] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAndParseXML() {
      try {
        setLoading(true);
        setError(null);

        // Fetch XML file
        const response = await fetch(xmlPath);

        if (!response.ok) {
          throw new Error(`Failed to load XML file: ${response.statusText}`);
        }

        const xmlText = await response.text();

        // Parse XML
        const { surfaces: parsedSurfaces, spaces: parsedSpaces } = parseXMLWithSpaces(xmlText);

        if (isMounted) {
          setSurfaces(parsedSurfaces);
          setSpaces(parsedSpaces);
          setLoading(false);
        }
      } catch (err) {
        console.error('Error loading/parsing XML:', err);
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    loadAndParseXML();

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false;
    };
  }, [xmlPath]);

  return { surfaces, spaces, loading, error };
}
