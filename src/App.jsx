import React from 'react'
import Card from './components/Card'


function App() {

  const jobOpenings = [
    {
      brandLogo: "https://logo.clearbit.com/meta.com",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hour",
      location: "Karachi, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/apple.com",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$60/hour",
      location: "Lahore, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      datePosted: "10 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hour",
      location: "Islamabad, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/netflix.com",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hour",
      location: "Karachi, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/google.com",
      companyName: "Google",
      datePosted: "3 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hour",
      location: "Lahore, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      datePosted: "6 days ago",
      post: "Software Engineer Intern",
      tag1: "Part Time",
      tag2: "Internship",
      pay: "$25/hour",
      location: "Karachi, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/tesla.com",
      companyName: "Tesla",
      datePosted: "4 weeks ago",
      post: "Data Analyst",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hour",
      location: "Islamabad, Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/openai.com",
      companyName: "OpenAI",
      datePosted: "8 weeks ago",
      post: "AI Research Assistant",
      tag1: "Remote",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Remote - Pakistan"
    },
    {
      brandLogo: "https://logo.clearbit.com/nvidia.com",
      companyName: "NVIDIA",
      datePosted: "2 days ago",
      post: "Graphics Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hour",
      location: "Lahore, Pakistan"
    },
    {
      brandLogo: "https://tse3.mm.bing.net/th/id/OIP.cZUolFaIxj6ONHV5qRJ1DwHaE8?pid=Api&P=0&h=220",
      companyName: "IBM",
      datePosted: "5 weeks ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hour",
      location: "Karachi, Pakistan"
    }
  ];
// console.log(jobOpenings)  
  return (
    <div className='parent'>
    {jobOpenings.map((elem , idx)=>{
     return <div key={idx}>
       <Card brandLogo={elem.brandLogo} company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} date={elem.datePosted}/> 
     </div>
    })}
    </div>
  )
}

export default App
