export interface MongoPost {
  _id: number;
  id?: number;
  image?: string;
  title?: string | null;
  category?: string;
  description?: string | null;
  body?: string | null;
  url?: string | null;
}
