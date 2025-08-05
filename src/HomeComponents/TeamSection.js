import pic1 from '../images/Picture (1).png';
import pic2 from '../images/Picture (2).png';
import pic3 from '../images/Picture (3).png';
import pic4 from '../images/Picture (4).png';
import pic5 from '../images/Picture (5).png';
import pic6 from '../images/Picture.png';
import { TeamItem } from './TeamItem';
import { useState, useEffect } from 'react';
import "../App.css";

const teamMembers = [
    {
        name: "John Smith",
        jobTitle: "CEO and Founder",
        description: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.",
        image: pic1,
        linkedin: "https://www.linkedin.com/in/johnsmith"
    },
    {
        name: "Jane Doe",
        jobTitle: "Director of Operations",
        description: "7+ years of experience in project management and team leadership. Strong organizational and communication skills.",
        image: pic2,
        linkedin: "https://www.linkedin.com/in/janedoe"
    },
    {
        name: "Michael Brown",
        jobTitle: "Senior SEO Specialist",
        description: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.",
        image: pic3,
        linkedin: "https://www.linkedin.com/in/michaelbrown"
    },
    {
        name: "Emily Johnson",
        jobTitle: "PPC Manager",
        description: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.",
        image: pic4,
        linkedin: "https://www.linkedin.com/in/emilyjohnson"
    },
    {
        name: "Brian Williams",
        jobTitle: "Social Media Specialist",
        description: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement.",
        image: pic5,
        linkedin: "https://www.linkedin.com/in/brianwilliams"
    },
    {
        name: "Sarah Kim",
        jobTitle: "Content Creator",
        description: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries.",
        image: pic6,
        linkedin: "https://www.linkedin.com/in/sarahkim"
    },
    {
        name: "John Smith",
        jobTitle: "CEO and Founder",
        description: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.",
        image: pic1,
        linkedin: "https://www.linkedin.com/in/johnsmith"
    },
    // Add more if needed...
];

export function TeamSection() {
    const [sliceValue, setSliceValue] = useState(6);
    const [buttonClicked, onButtonClicked] = useState(false);

    useEffect(() => {
        if (buttonClicked) {
            setSliceValue(teamMembers.length);
        } else {
            setSliceValue(6);
        }
    }, [buttonClicked]);

    return (
        <div className='TeamFullContainer'>
            <div className="container">
                <div className="row justify-content-center">
                    {teamMembers.slice(0, sliceValue).map((item, index) => (
                        <div key={index} className="col-s-12 col-md-4 mb-4">
                            <TeamItem
                                name={item.name}
                                jobTitle={item.jobTitle}
                                image={item.image}
                                description={item.description}
                                linkedin={item.linkedin}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <button
                className='showallteam-btn'
                onClick={() => onButtonClicked(!buttonClicked)}
            >
                {buttonClicked ? "See less" : "See all team"}
            </button>
        </div>
    );
}
