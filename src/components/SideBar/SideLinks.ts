import {
  LayoutDashboard,
  School,
  ClipboardList,
  Users,
  Award,
  Settings,
  GraduationCap,
  UserPlus,
  History,
} from "lucide-react";

export const navigation = [

    
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    label: "School Management",
    icon: School,
    children: [
      {
        label: "School Information",
        to: "/school-information",
      },
      {
        label: "School Classes",
        to: "/school-classes",
      },
    ],
  },

  {
    label: "Admissions",
    icon: ClipboardList,
    children: [
      {
        label: "Admission Applications",
        to: "/admissions-app",
      },
      {
        label: "Approved Admissions",
        to: "/approved-admissions",
      },
      {
        label: "Rejected Admissions",
        to: "/rejected-admissions",
      },
    ],
  },

  {
    label: "Student Management",
    icon: Users,
    children: [
      {
        label: "Register Student",
        to: "/register-students",
      },
      {
        label: "Student List",
        to: "/student-list",
      },
      {
        label: "Student Profiles",
        to: "/student-profiles",
      },
      {
        label: "Class History",
        to: "/student-class-history",
      },
    ],
  },

  {
    label: "Student Leadership",
    icon: Award,
    children: [
      {
        label: "Leadership Dashboard",
        to: "/student-leadership",
      },
      {
        label: "Leadership Positions",
        to: "/leadership-positions",
      },
      {
        label: "Student Appointments",
        to: "/student-appointments",
      },
      {
        label: "Responsibilities",
        to: "/leadership-responsibilities",
      },
      {
        label: "Leadership History",
        to: "/leadership-history",
      },
    ],
  },

  {
    label: "Settings",
    to: "/settings",
    icon: Settings,
  },
];