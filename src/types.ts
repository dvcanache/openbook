export interface Book {
  key: string;
  title: string;
  authors: { name: string }[];
  cover_id: number;
  subject: string[];
  first_publish_year?: number;
}
