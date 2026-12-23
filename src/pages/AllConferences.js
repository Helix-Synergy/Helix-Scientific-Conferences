import React from 'react';
// import './AllConferences.css';
import SEO from '../components/SEO';

// // Image URLs for each field (you can replace these with actual images)
// const fieldImages = {
//   "FOOD & AGRI": "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=250&fit=crop",
//   "MEDICAL": "https://images.unsplash.com/photo-1516549655669-df565bcfbc19?w=400&h=250&fit=crop",
//   "LIFE SCIENCES": "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=250&fit=crop",
//   "SCIENCE & TECHNOLOGY": "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
//   "PHARMA": "https://images.unsplash.com/photo-1585435557343-3b092031d77a?w=400&h=250&fit=crop",
//   "NURSING": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
//   "Digi": "https://cdn.sanity.io/images/0vv8moc6/mhe/7fbfb1af70cd235247dcf65e5d4aa94b3d02cd1a-8500x4000.jpg?fit=crop&auto=format",
//   "Food":"https://tse4.mm.bing.net/th/id/OIP.o0uJsoIlV3JTZo9K6qEDrQHaE7?pid=Api&P=0&h=180",
//   "Medi":"https://wallpaperaccess.com/full/3275630.jpg",
//   "Bio":"https://wallpapercave.com/wp/wp9283244.jpg",
//   "e":"https://wallpaperaccess.com/full/3310619.jpg",
//   "ee":"https://www.idbs.com/wp-content/uploads/2024/01/BL_Blog_Feature_Image_PR_9_Webpage_2048x1152.png",
//   "n":"https://tse2.mm.bing.net/th/id/OIP.M-gUvAXPG88mKN_9tx2uBAHaEK?pid=Api&P=0&h=180",
//   "Food-Meet":"https://images.squarespace-cdn.com/content/v1/57879a6cbebafb879f256735/1712835327056-D280SHVHRBB49J5M58TM/CH040421-5.jpg",
//   "osaka":"https://wallpapers.com/images/hd/information-technology-1920-x-1080-background-yj5lntx9lzio3yiz.jpg",
//   "tech":"https://wallpapers.com/images/hd/information-technology-1920-x-1080-background-yj5lntx9lzio3yiz.jpg",
//   "bio":" https://florenciahealthcare.com/wp-content/uploads/2023/10/Slider-01.jpg",
//   "medical":"https://www.pixelstalk.net/wp-content/uploads/images1/Medical-Wallpapers-HD-Free-download.jpg",
//   "biocon":"https://thesaudiboom.com/wp-content/uploads/2024/01/1-Saudi-Arabia-Launches-National-Biotechnology-Strategy-To-Become-Global-BioTech-Hub-by-2040-scaled.jpeg",
//   "nursing":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlogsZ1LK2PopL1jGerEig3DzWzYk2I8_I3A&s"





// };

// const conferenceData = [
//   // FOOD & AGRI
//      {
//     field: "Food-Meet",
//     title: "Global Summit on Food, Agriculture & Environmental Sciences",
//     shortName: "FOODMEET-2027",
//     date: "Apr 23-24 | 2027",
//     venue: "Barcelona | Spain"
//   },
//   {
//     field: "FOOD & AGRI",
//     title: "World Summit on Sustainable Agricultural Practices",
//     shortName: "Agriprac-2027",
//     date: "Apr 23-24 | 2027",
//     venue: "Barcelona | Spain"
//   },
//   {
//     field: "Food",
//     title: "Global Foodomics Conclave",
//     shortName: "Foodomics-2027",
//     date: "Apr 23-24 | 2027",
//     venue: "Barcelona | Spain"
//   },
 
  
//   // MEDICAL
//    {
//     field: "medical",
//     title: "World Medical Conclave",
//     shortName: "MEDICLAVE 2027",
//     date: "May 21-22 | 2027",
//     venue: "Vienna | Austria"
//   },

//   {
//     field: "Medi",
//     title: "International Conference on Precision Medicine & Personalized Therapies",
//     shortName: "Precision Medicine-2027",
//     date: "May 21-22 | 2027",
//     venue: "Vienna | Austria"
//   },
//   {
//     field: "MEDICAL",
//     title: "World Summit Preventive Medicine & Public Health Innovations",
//     shortName: "Public Health-2027",
//     date: "May 21-22 | 2027",
//     venue: "Vienna | Austria"
//   },
  
//   // LIFE SCIENCES
//    {
//     field: "biocon",
//     title: "International Conference on Applied Lifesciences",
//     shortName: "BIOCON-2027",
//     date: "Jun 25-26 | 2027",
//     venue: "Amsterdam | Netherlands"
//   },
//   {
//     field: "LIFE SCIENCES",
//     title: "World Synthetic Biology & Bioengineering Conclave",
//     shortName: "Synthetic Biology - 2027",
//     date: "Jun 25-26 | 2027",
//     venue: "Amsterdam | Netherlands"
//   },
//   {
//     field: "Bio",
//     title: "Global Colloquium on Biosolutions for Global Challenges",
//     shortName: "Biosol -2027",
//     date: "Jun 25-26 | 2027",
//     venue: "Amsterdam | Netherlands"
//   },
  
//   // SCIENCE & TECHNOLOGY
//     {
//     field: "tech",
//     title: "World Science & Technology Summit",
//     shortName: "TECHMATICS-2027",
//     date: "Feb 22-23 | 2027",
//     venue: "Osaka | Japan"
//   },
//   {
//     field: "SCIENCE & TECHNOLOGY",
//     title: "International conference on Quantum Computing & Information Science",
//     shortName: "Quantum Computing-2027",
//     date: "Feb 22-23 | 2027",
//     venue: "Osaka | Japan"
//   },
//   {
//     field: "e",
//     title: "World Summit on Engineering, Energy & Applied Technologies",
//     shortName: "EAT-2027",
//     date: "Feb 22-23 | 2027",
//  venue: "Osaka | Japan"
//   },
  
//   // PHARMA
//     {
//     field: "bio",
//     title: "International Conference on Advanced Pharmaceutical Sciences",
//     shortName: "PHARMATECH-2027",
//     date: "Mar 22-23 | 2027",
//     venue: "Singapore | Singapore"
//   },
//   {
//     field: "ee",
//     title: "Global Conclave on Drug Discovery & Development Innovations",
//     shortName: "Drugs-2027",
//     date: "Mar 22-23 | 2027",
//     venue: "Singapore | Singapore"
//   },
//   {
//     field: "n",
//     title: "World Summit on Biologics, Biosimilars & Biopharmaceuticals",
//     shortName: "Biosimilars-2027",
//     date: "Mar 22-23 | 2027",
//     venue: "Singapore | Singapore"
//   },
  
//   // NURSING
//     {
//     field: "nursing",
//     title: "World summit on Nursing & Nurse Practices",
//     shortName: "NURSESUMMIT-2027",
//     date: "Aug 23-24 | 2027",
//     venue: "Dubai | UAE"
//   },
//   {
//     field: "NURSING",
//     title: "International Conference on Critical Care & Emergency Nursing",
//     shortName: "Critical Care-2027",
//     date: "Aug 23-24 | 2027",
//     venue: "Dubai | UAE"
//   },
//   {
//     field: "Digi",
//     title: "Global Digital Health, AI & Nursing Informatics Convlave",
//     shortName: "Nursing Informative-2027",
//     date: "Aug 23-24 | 2027",
//     venue: "Dubai | UAE"

//   }
// ];

// const AllConferences = () => {
//   return (
//     <div className="conferences-container">
// <header className="conferences-header">
//   <h1>HELIX CONFERENCES - 2027</h1>
// </header>

      
//       <div className="cards-container">
//         {conferenceData.map((conference, index) => (
//           <div key={index} className="conference-card">
//             <div className="card-image">
//               <img 
//                 src={fieldImages[conference.field] || fieldImages["MEDICAL"]} 
//                 alt={conference.field}
//                 onError={(e) => {
//                   e.target.src = "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop";
//                 }}
//               />
//               <div className="image-overlay"></div>
//               <div className="date-badge">{conference.date}</div>
//             </div>
            
//             <div className="card-content">
//               <h3 className="conference-title">{conference.title}</h3>
              
//               <div className="card-details">
//                 <div className="detail-item">
//                   <span className="detail-icon">📅</span>
//                   <span className="detail-value">{conference.date}</span>
//                 </div>
                
//                 <div className="detail-item">
//                   <span className="detail-icon">📍</span>
//                   <span className="detail-value">{conference.venue}</span>
//                 </div>
//               </div>
              
//               <div className="card-footer">
//                 {/* <span className="field-badge">{conference.field}</span> */}
//                 {/* <button className="learn-more-btn">
//                   Learn More →
//                 </button> */}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AllConferences;
import React from 'react';
import './AllConferences.css';

// Image URLs for each field
const fieldImages = {
  "FOOD & AGRI": "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=250&fit=crop",
  "MEDICAL": "https://images.unsplash.com/photo-1516549655669-df565bcfbc19?w=400&h=250&fit=cro",
  "LIFE SCIENCES": "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=250&fit=crop",
  "SCIENCE & TECHNOLOGY": "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop",
  "PHARMA": "https://images.unsplash.com/photo-1585435557343-3b092031d77a?w=400&h=250&fit=crop",
  "NURSING": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
  "Digi": "https://cdn.sanity.io/images/0vv8moc6/mhe/7fbfb1af70cd235247dcf65e5d4aa94b3d02cd1a-8500x4000.jpg?fit=crop&auto=format",
  "Food": "https://tse4.mm.bing.net/th/id/OIP.o0uJsoIlV3JTZo9K6qEDrQHaE7?pid=Api&P=0&h=180",
  "Medi": "https://wallpaperaccess.com/full/3275630.jpg",
  "Bio": "https://wallpapercave.com/wp/wp9283244.jpg",
  "e": "https://wallpaperaccess.com/full/3310619.jpg",
  "ee": "https://www.idbs.com/wp-content/uploads/2024/01/BL_Blog_Feature_Image_PR_9_Webpage_2048x1152.png",
  "n": "https://tse2.mm.bing.net/th/id/OIP.M-gUvAXPG88mKN_9tx2uBAHaEK?pid=Api&P=0&h=180",
  "Food-Meet": "https://images.squarespace-cdn.com/content/v1/57879a6cbebafb879f256735/1712835327056-D280SHVHRBB49J5M58TM/CH040421-5.jpg",
  "osaka": "https://wallpapers.com/images/hd/information-technology-1920-x-1080-background-yj5lntx9lzio3yiz.jpg",
  "tech": "https://wallpapers.com/images/hd/information-technology-1920-x-1080-background-yj5lntx9lzio3yiz.jpg",
  "bio": "https://florenciahealthcare.com/wp-content/uploads/2023/10/Slider-01.jpg",
  "medical": "https://www.pixelstalk.net/wp-content/uploads/images1/Medical-Wallpapers-HD-Free-download.jpg",
  "biocon": "https://thesaudiboom.com/wp-content/uploads/2024/01/1-Saudi-Arabia-Launches-National-Biotechnology-Strategy-To-Become-Global-BioTech-Hub-by-2040-scaled.jpeg",
  "nursing": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlogsZ1LK2PopL1jGerEig3DzWzYk2I8_I3A&s",

  "food-tech-expo":"https://images.yourstory.com/cs/wordpress/2016/03/foodtech.jpg",
  "millets":"https://www.zettafarms.com/wp-content/uploads/2024/01/blog-7.jpg",
  "medicine":"https://cdn.pixabay.com/photo/2023/10/01/14/40/medicine-8287535_1280.jpg",
  "rare":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp1rD-4ayjUib1DET_1b2JFcmxrb6ZUcSHkQ&s",
  "energy":"https://sdg.iisd.org/wp-content/uploads/2023/08/cg642.jpg",
  "pharma-access":"https://img.freepik.com/free-photo/medicine-capsules-global-health-with-geometric-pattern-digital-remix_53876-126742.jpg",
  "nursing-lead":"https://wallpapers.com/images/hd/beautiful-indian-nurse-05s83ahwccah9a3i.jpg"
};


// 🔗 Add links for specific conferences
const conferenceData = [
 
  // Qunatam
  {
    field: "tech",
    title: "World Quantam Technology Summit",
    shortName: "QUANTUMTECH-2027",
    date: "Feb 22-23 | 2027",
    venue: "Osaka | Japan",
    link: "https://quantumtech.helixconferences.com/"
  },
  {
    field: "SCIENCE & TECHNOLOGY",
    title: "Zero-Trust Security & AI Defense Forum",
    shortName: "ZEROTRUSTAI-2027",
    date: "Feb 22-23 | 2027",
    venue: "Osaka | Japan",
        link: "https://zerotrust-ai.helixconferences.com/"
  },
  {
    field: "e",
    title: "Smart Materials, Nanotech & Advanced Manufacturing Congress",
    shortName: "SMARTMATERIALS-2027",
    date: "Feb 22-23 | 2027",
    venue: "Osaka | Japan",
        link: "https://smartmaterials.helixconferences.com/"
  },
  // 4
    {
    field: "energy",
    title: "Advanced Materials & Clean Energy Forum",
    shortName: "MATENERGY-2027",
    date: "Feb 22-23 | 2027",
    venue: "Osaka | Japan",
        link: "https://advancedmaterials.helixconferences.com/"
  },
// Pharmatech
  {
    field: "bio",
    title: "Advanced Pharmaceutical Sciences Forum",
    shortName: "PHARMATECH-2027",
    date: "Mar 22-23 | 2027",
    venue: "Singapore | Singapore",
    link: "https://pharmatech.helixconferences.com/"
  },
  {
    field: "ee",
    title: "AI Drug Discovery Conclave",
    shortName: "AIDRUG-2027",
    date: "Mar 22-23 | 2027",
    venue: "Singapore | Singapore",
     link:"https://drugdiscovery.helixconferences.com/"
  },
  {
    field: "n",
    title: "Cell & Gene Therapy Manufacturing Summit",
    shortName: "CELLGENE-2027",
    date: "Mar 22-23 | 2027",
    venue: "Singapore | Singapore",
         link:"https://cellgene.helixconferences.com/"
    
  },
  // 4
   {
    field: "pharma-access",
    title: "Pharmaceutical Access & Policy Summit",
    shortName: "PHARMACCESS-2027",
    date: "Mar 22-23 | 2027",
    venue: "Singapore | Singapore",
    link:"https://pharma.helixconferences.com/"
  },
// Nursing
  {
    field: "nursing",
    title: "Nursing & Nurse Practices Conclave",
    shortName: "NURSESUMMIT-2027",
    date: "Aug 23-24 | 2027",
    venue: "Dubai | UAE",
      link:"https://nursesummit.helixconferences.com/"
  },
  {
    field: "NURSING",
    title: "AI in Nursing Practice & Leadership Forum",
    shortName: "AINURSE-2027",
    date: "Aug 23-24 | 2027",
    venue: "Dubai | UAE",
      link:"https://nursing.helixconferences.com/"
  },
  {
    field: "Digi",
    title: "Emergency Response & Critical Care Summit",
    shortName: "ER-SUMMIT-2027",
    date: "Aug 23-24 | 2027",
    venue: "Dubai | UAE",
      link:"https://criticalcare.helixconferences.com/"
  },
  // 4
    {
    field: "nursing-lead",
    title: "Nursing Leadership & Workforce Excellence Summit",
    shortName: "NURSELEAD-2027",
    date: "Aug 23-24 | 2027",
    venue: "Dubai | UAE",
      link:"https://nursingleadership.helixconferences.com/"
  }
];
const conferenceData1 = [
  // Food
  {
    field: "Food-Meet",
    title: "Food, Agriculture & Environmental Sciences Forum",
    shortName: "FOODMEET-2027",
    date: "Apr 26-27 | 2027",
    venue: "Barcelona | Spain",
    link: "https://foodmeet.helixconferences.com/"
  },
  {
    field: "FOOD & AGRI",
    title: "Food Microbiome Summit",
    shortName: "FOODMICRO-2027",
   date: "Apr 26-27 | 2027",
    venue: "Barcelona | Spain",
    link:"https://foodmicrobiome.helixconferences.com/"
  },
  // 3
  {
    field: "Food",
    title: "Regenerative AgriTech Forum",
    shortName: "AGRIREGEN-2027",
  date: "Apr 26-27 | 2027",
    venue: "Barcelona | Spain",
     link:"https://agritech.helixconferences.com/"
  },
    {
    field: "food-tech-expo",
    title: "Future FoodTech Expo",
    shortName: "FOODTECH-2027",
     date: "Apr 26-27 | 2027",
    venue: "Barcelona | Spain",
     link:"https://foodtech.helixconferences.com/"
  },
  // 5
    {
    field: "millets",
    title: "Millets & Climate-Resilient Agriculture Summit",
    shortName: "MILLETS-2027",
    date: "Apr 26-27 | 2027",
    venue: "Barcelona | Spain",
     link:"https://millets.helixconferences.com/"
  },
  // Medical 
// 1
  {
    field: "medical",
    title: "Advanced Medical Practices Conclave",
    shortName: "MEDICLAVE 2027",
    date: "May  24-25 | 2027",
    venue: "Vienna | Austria",
    link: "https://mediclave.helixconferences.com/"
  },
// 2
  {
    field: "Medi",
    title: "Digital Pathology & AI Diagnostics Congress",
    shortName: "DIGIPATH-2027",
   date: "May  24-25 | 2027",
    venue: "Vienna | Austria",
     link:"https://digital-pathology.helixconferences.com/"
  },
  // 3
  {
    field: "MEDICAL",
    title: "Precision Medicine Summit",
    shortName: "PRECISIONMEDICINE-2027",
   date: "May  24-25 | 2027",
    venue: "Vienna | Austria",
     link:"https://precisionmedicine.helixconferences.com/"

  },
  // 4
    {
    field: "medicine",
    title: "Aesthetic Medicine & Cosmetic Innovation Summit",
    shortName: "AESTHETICA-2027",
 date: "May  24-25 | 2027",
    venue: "Vienna | Austria",
     link:"https://cosmetology.helixconferences.com/"
  },
// Biocon
// 1
  {
    field: "biocon",
    title: "International Conference on Applied Lifesciences",
    shortName: "BIOCON-2027",
    date: "Jun 29-30 | 2027",
    venue: "Amsterdam | Netherlands",
    link: "https://biocon.helixconferences.com/"
  },
  //2
  {
    field: "LIFE SCIENCES",
    title: "International Synthetic Biology & Bioengineering Forum",
    shortName: "SYNBIO-2027",
   date: "Jun 29-30 | 2027",
    venue: "Amsterdam | Netherlands",
  link: "https://syntheticbiology.helixconferences.com/"
  },
  // 3
  {
    field: "Bio",
    title: "Microbiome Therapeutics Summit",
    shortName: "MICROBIOME-2027",
   date: "Jun 29-30 | 2027",
    venue: "Amsterdam | Netherlands",
        link: "https://microbiome.helixconferences.com/"
  },
    {
    field: "rare",
    title: "International Rare Disease & Orphan Drug Congress",
    shortName: "RAREDISEASE-2027",
    date: "Jun 29-30 | 2027",
    venue: "Amsterdam | Netherlands",
        link: "https://raredisease.helixconferences.com/"
  },
  
];

const AllConferences = () => {
  return (
    <div className="conferences-container">
      <SEO
        title="International Conferences 2027 | Helix Conferences"
        description="Explore 25 international conferences across science and technology, pharma, food and agriculture, medical sciences, life sciences and nursing, with dates and venues for 2027."
        keywords="international conferences 2027, scientific conferences, technology summits, pharma conferences, food science conferences, medical conferences, life sciences conferences, nursing conferences"
        url="https://helixconferences.com/conferences"
        canonical="https://helixconferences.com/conferences"
        image="https://helixconferences.com/social-preview.jpg"
      />
      <header className="conferences-header">
        <h1>International Conferences 2027</h1>
      </header>
      <h2 className="text-center text-3xl font-semibold text-gray-700 mb-8">
        Science, Pharma & Nursing Conferences
      </h2>
      <div className="cards-container">
        {conferenceData.map((conference, index) => (
          <div
            key={index}
            className="conference-card"
            onClick={() => {
              if (conference.link) {
                window.open(conference.link, "_blank");
              } else {
                window.location.reload(); // same page refresh
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <div className="card-image">
              <img
                src={fieldImages[conference.field] || fieldImages["MEDICAL"]}
                alt={conference.field}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop";
                }}
              />
              <div className="image-overlay"></div>
              <div className="date-badge">{conference.date}</div>
            </div>

            <div className="card-content">
              <h3 className="conference-title">{conference.title}</h3>

              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-value">{conference.date}</span>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-value">{conference.venue}</span>
                </div>
              </div>

              <div className="card-footer"></div>
            </div>
          </div>
        ))}
      </div>
      <br></br>
      <br></br>
       <h2 className="text-center text-4xl font-semibold text-gray-700 mb-8">
        Food, Medical & Life Sciences Conferences
      </h2>
      <div className="cards-container">
        {conferenceData1.map((conference, index) => (
          <div
            key={index}
            className="conference-card"
            onClick={() => {
              if (conference.link) {
                window.open(conference.link, "_blank");
              } else {
                window.location.reload(); // same page refresh
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <div className="card-image">
              <img
                src={fieldImages[conference.field] || fieldImages["MEDICAL"]}
                alt={conference.field}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop";
                }}
              />
              <div className="image-overlay"></div>
              <div className="date-badge">{conference.date}</div>
            </div>

            <div className="card-content">
              <h3 className="conference-title">{conference.title}</h3>

              <div className="card-details">
                <div className="detail-item">
                  <span className="detail-icon">📅</span>
                  <span className="detail-value">{conference.date}</span>
                </div>

                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-value">{conference.venue}</span>
                </div>
              </div>

              <div className="card-footer"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllConferences;
