export interface User {
  id?: number;        // optionnel car souvent généré par le backend
  name: string;
  email: string;
  password?: string;  // optionnel, on ne renvoie pas toujours le mot de passe
  imageUrl?: string;
  image?: string; 
  adresse?: string;
  
}