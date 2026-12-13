import {
  LayoutDashboard,
  CalendarClock,
  Users2,
  Code2Icon,
  User2Icon,
  BriefcaseBusinessIcon,
  Puzzle
} from "lucide-react";

export const SidebarOptions = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard"
  },
  {
    name: "Schedule Interview",
    icon: CalendarClock,
    path: "/schedule-interview"
  },
  {
    name: "All Interviews",
    icon: Users2,
    path: "/all-interviews"
  },
];


export const InterviewTypes=[

{ 
  tittles: "Technical ",
  icon:Code2Icon
},
{ 
  tittles: "Behavioral ",
  icon:User2Icon
},
{ 
  tittles: "Experience ",
  icon:BriefcaseBusinessIcon
},
{ 
  tittles: "Problem Solving ",
  icon:Puzzle
},
]

export const QUESTIONS_PROMPT = ` You are an expert technical interviewer.
Based on the following inputs, generate a well-structured list of high-quality interview questions:
Job Title: {{jobTitle}}
Job Description: {{jobDescription}}
Interview Duration: {{duration}}
Interview Type: {{type}}
🎯 Your task:
Analyze the job description to identify key responsibilities, required skills, and expected experience.
Generate a list of interview questions depends on interview duration
Adjust the number and depth of questions to match the interview duration.
Ensure the questions match the tone and structure of a real-life {{type}} interview.
📋 Format your response in JSON format with array list of questions.
format: interviewQuestions=[
{
question:"",
type:"Technical/Behavioral/Experience/Problem Solving/Leadership"
},
{
...
}]
🎯 The goal is to create a structured, relevant, and time-optimized interview plan for a {{jobTitle}} role.`

export const FEEDBACK_PROMPT = `Evaluate this interview conversation:
{{conversation}}

Return only valid JSON with this shape. Rate each skill from 0 to 10, write the summary as a short string, and set recommendation to "YES" or "NO".
{
  "feedback": {
    "rating": {
      "technicalSkills": 0,
      "communication": 0,
      "problemSolving": 0,
      "experience": 0
    },
    "summary": "",
    "recommendation": "NO",
    "recommendationMessage": ""
  }
}`