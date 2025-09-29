import { College } from '../types';

export const collegesData: College[] = [
  {
    id: 1,
    name: "ABC Engineering College",
    location: "Hyderabad",
    course: "Computer Science",
    fee: 120000
  },
  {
    id: 2,
    name: "XYZ Institute of Technology",
    location: "Bangalore",
    course: "Electronics",
    fee: 100000
  },
  {
    id: 3,
    name: "Sunrise Business School",
    location: "Chennai",
    course: "MBA",
    fee: 150000
  },
  {
    id: 4,
    name: "Greenfield Medical College",
    location: "Hyderabad",
    course: "MBBS",
    fee: 250000
  },
  {
    id: 5,
    name: "National Institute of Design",
    location: "Pune",
    course: "Design",
    fee: 130000
  },
  {
    id: 6,
    name: "Tech Valley Engineering",
    location: "Vizag",
    course: "Mechanical",
    fee: 110000
  },
  {
    id: 7,
    name: "Lakeside Arts College",
    location: "Chennai",
    course: "Fine Arts",
    fee: 80000
  },
  {
    id: 8,
    name: "Royal Law University",
    location: "Delhi",
    course: "Law",
    fee: 140000
  },
  {
    id: 9,
    name: "City Polytechnic Institute",
    location: "Mumbai",
    course: "Diploma",
    fee: 60000
  },
  {
    id: 10,
    name: "Bright Future College of Education",
    location: "Pune",
    course: "B.Ed",
    fee: 70000
  }
];

export const locations = ['All', 'Hyderabad', 'Bangalore', 'Chennai', 'Pune', 'Vizag', 'Delhi', 'Mumbai'];
export const courses = ['All', 'Computer Science', 'Electronics', 'MBA', 'MBBS', 'Design', 'Mechanical', 'Fine Arts', 'Law', 'Diploma', 'B.Ed'];