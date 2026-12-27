import icon1 from '../images/icons/telecharger.png'
import icon2 from '../images/icons/coche.png'
import icon3 from '../images/icons/heureux.png'

import blog7 from '../images/blog/blog7.jpg'
import blog8 from '../images/blog/blog8.jpg'
import blog9 from '../images/blog/blog9.jpg'


import hero1 from '../images/hero1.jpg'
import hero2 from '../images/hero2.jpg'
import hero3 from '../images/hero3.jpg'
import hero4 from '../images/hero4.jpg'



import catimage1 from '../images/categories/romance.webp'
import catimage2 from '../images/categories/toys.webp'
import catimage3 from '../images/categories/bussiness.webp'
import catimage4 from '../images/categories/children.webp'
import catimage5 from '../images/categories/fiction.webp'
import catimage6 from '../images/categories/manga.webp'
import catimage7 from '../images/categories/technology.webp'
import catimage8 from '../images/categories/entrepreneur.webp'

import team1 from '../images/team/team1.jpg'
import team2 from '../images/team/team2.jpg'
import team3 from '../images/team/team3.jpg'

export const servicesData = [
    {
        id: 1,
        desc:"Free Download of Books",
        icon: icon1
    },
    {
        id: 2,
        desc:"Secure & Reliable",
        icon: icon2
    },
    {
        id: 3,
        desc:"Happy Readers",
        icon: icon3
    }
]

export const categoriesData = [
    {
        id:1,
        name:"Romance",
        image:catimage1
    },{
        id:2,
        name:"Toys",
        image:catimage2
    },{
        id:3,
        name:"Business",
        image:catimage3
    },{
        id:4,
        name:"Children",
        image:catimage4
    },{
        id:5,
        name:"Fiction",
        image:catimage5
    },{
        id:6,
        name:"Manga",
        image:catimage6
    },{
        id:7,
        name:"Technology",
        image:catimage7
    },{
        id:8,
        name:"Entrepreneur",
        image:catimage8
    },
    
]

export const testimonialsData = [
    {
        id:1,
        name:"Sarah Johnson",
        desc:"BookChimp has made discovering new books so easy. I love the variety and the simple experience!",
        image:"https://randomuser.me/api/portraits/women/1.jpg",
        stars: 5
    },
    {
        id:2,
        name:"Emily Carter",
        desc:"A wonderful place to find my next read. The collection is impressive, and I always find something interesting.",
        image:"https://randomuser.me/api/portraits/women/2.jpg",
        stars: 4
    },
    {
        id:3,
        name:"John Smith",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
        image:"https://randomuser.me/api/portraits/men/1.jpg",
        stars: 5
    },
    {
        id:4,
        name:"Michael Brown",
        desc:"I enjoy exploring different genres and discovering books I wouldn't have found otherwise.",
        image:"https://randomuser.me/api/portraits/men/2.jpg",
        stars: 4
    },
    {
        id:5,
        name:"John Doe",
        desc:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
        image:"https://randomuser.me/api/portraits/men/3.jpg",
        stars: 3
    }
]  

export const blogData = [
    {
        id:1,
        title:"10 Books Everyone Should Read at Least Once",
        desc:"Discover timeless stories that can inspire your imagination and change your perspective.",
        image:blog7,
        date:"2023-01-01"
    },
    {
        id:2,
        title: "How to Build a Daily Reading Habit",
        desc: "Simple ways to make reading a rewarding part of your everyday routine.",
        image: blog8,
        date: "2024-12-16"
    },
    {
        id:3,
        title: "Discover the Magic of Fantasy Books",
        desc: "Step into extraordinary worlds filled with adventure, imagination, and unforgettable characters.",
        image: blog9,
        date: "2024-12-16"
    }
]

export const heroSectionData = [
    {
        id:1,
        page:"/",
        title:"Discover Your Next Favorite Book",
        desc:"Explore a world of knowledge, inspiration, and imagination. Discover carefully selected books across different genres and find the perfect read to inspire your next chapter.",
        image:hero1
    },
    {
        id:2,
        page:"/about-us",
        title:"About BookChimp",
        desc:"BookChimp is your ultimate destination for discovering and exploring a wide range of books. Our platform offers a curated selection of titles across various genres, ensuring that every reader finds something to captivate their imagination.",
        image:hero2
    },
    {
        id:3,
        page:"/books",
        title:"Explore Our Book Collection",
        desc:"Dive into a world of literary treasures with our extensive book collection. From timeless classics to contemporary bestsellers, we offer a diverse range of genres and authors to satisfy every reader's taste.",
        image:hero3
    },
    {
        id:4,
        page:"/contact",
        title:"Get in Touch with BookChimp",
        desc:"Have questions, feedback, or inquiries? Our dedicated team is here to assist you. Reach out to us through our contact page, and we'll be happy to help you with any information you need.",
        image:hero4
    },
    {
        id:5,
        page:"/open"
    }

]

export const TeamData = [
    {
        id:1,
        name:"John Doe",
        role:"Founder & CEO",
        image:team1,
    },
    {
        id:2,
        name:"Jane Smith",
        role:"Chief Marketing Officer",
        image:team2,
    },
    {
        id:3,
        name:"Michael Johnson",
        role:"Lead Developer",
        image:team3
    }
]