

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




export interface AdmissionAppication {
  applicantName: string;
  dateOfBirth: string;
  phone: string;
  gender: "MALE" | "FEMALE",
  parentName:String
  parentPhone:String
  parentEmail: string;
  previousSchool: string;
  appliedClassId?: string;
}


export type UserType = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  accountType: "PLATFORM_ADMIN" | "SCHOOL_USER";
  role: UserRole;

  schoolId: string | null;
  school: School | null;

  isActive: boolean;

  createdAt: Date;
  updatedAt: Date;
};

export type School = {
  id: string;
  name: string;
  slug: string;
};

export type UserRole = 
  | "SUPER_ADMIN"
  | "ADMIN"
  | "TEACHER"
  | "ACCOUNTANT"
  | "HOUSE_MASTER"
  | "HEAD_OF_DEPARTMENT";