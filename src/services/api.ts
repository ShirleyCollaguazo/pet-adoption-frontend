import axios from 'axios';

// Configuración del cliente Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;

// DTO para creación de mascota
export interface CreatePetDto {
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'rabbit' | 'hamster' | 'other';
  breed: string;
  size: 'small' | 'medium' | 'large';
  age: 'puppy' | 'young' | 'adult' | 'senior';
  description: string;
  imageUrl?: string;
  images?: string[];
  color?: string;
  weight?: string;
  healthNotes?: string;
  behaviorNotes?: string;
  specialNeeds?: string[];
  isVaccinated?: boolean;
  isNeutered?: boolean;
  isMicrochipped?: boolean;
}

// DTO para actualización: permite campos opcionales
export type UpdatePetDto = Partial<CreatePetDto>;

// Funciones del API
export const getPets = () => api.get('/pets');
export const getPet = (id: string) => api.get(`/pets/${id}`);
export const adoptPet = (body: { petId: string; adopterId: string }) =>
  api.post('/adoptions', body);
export const createPet = (shelterId: string, body: CreatePetDto) =>
  api.post(`/pets/${shelterId}`, body);
export const updatePet = (id: string, body: UpdatePetDto) =>
  api.put(`/pets/${id}`, body);
export const deletePet = (id: string) => api.delete(`/pets/${id}`);
