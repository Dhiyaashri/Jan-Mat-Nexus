import Papa from 'papaparse';

export const loadCSVData = async (filePath) => {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${filePath}: ${response.statusText}`);
    }
    const csvText = await response.text();
    
    return new Promise((resolve, reject) => {
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          resolve(results.data);
        },
        error: (error) => {
          reject(error);
        }
      });
    });
  } catch (error) {
    console.error(`Error loading ${filePath}:`, error);
    return [];
  }
};

export const loadAllDatasets = async () => {
  const [voters, candidates, constituencies, booths] = await Promise.all([
    loadCSVData('/data/voters.csv'),
    loadCSVData('/data/candidates.csv'),
    loadCSVData('/data/constituencies.csv'),
    loadCSVData('/data/booths.csv'),
  ]);

  return {
    voters,
    candidates,
    constituencies,
    booths
  };
};
