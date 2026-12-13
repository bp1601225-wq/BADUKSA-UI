

export interface SchoolRegistration {
  name: string;
  email: string;
  phone: string;
  logo: string;
  schoolType:
    | "BASIC"
    | "SECONDARY"
    | "TERTIARY"
    | "INTERNATIONAL"
    | "VOCATIONAL"
    | "TECHNICAL"
    | "OTHER";
  country: string;
  region: string;
  city: string;
  address: string;
}