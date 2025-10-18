import axios from 'axios';
const API_URL = 'http://localhost:3004/files';

export const fetchFiles = async ({ page, limit, sort, searchTerm, all = false }) => {
  let params = {};
  if (!all) {
    params = {
      _page: page,
      _limit: limit,
      _sort: sort.column,
      _order: sort.direction,
      q: searchTerm
    };
  }
  
  const response = await axios.get(API_URL, { params });
  const total = response.headers['x-total-count'];

  return {
    files: response.data.map((file) => ({...file, id: parseInt(file.id)})),
    total: parseInt(total) || response.data.length
  };
};

export const uploadFile = async (fileData) => {
  const newFile = {
    ...fileData,
    id: Date.now(), 
    uploadedDate: new Date().toISOString().split('T')[0],
  };
  const response = await axios.post(API_URL, newFile);
  return response.data;
};