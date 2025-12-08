# CS601 Web Application Development - Term Project
## Matthew Van Gorden

## Overview
Welcome to my website! Please feel free to have a look around and get to know me a little more. This site includes a portfolio of the various projects I have completed for CS601 this semester. I have also added a page to review my résumé as well as a general page all about me, my story, and my interests. An image gallery contains dozens of pictures of some of my adventures throughout my life, especially in the last couple years.

As a software engineer, I feel like I am constantly learning new tools in the industry and growing as a developer. I have been working full time at Lockheed Martin for the last 5 years, but I still have so much to learn, and I will never learn all there is to know about being a software developer. Prior to this class, I have absolutely no web development experience, so I have learned so much these past 6 weeks. This website is my attempt to showcase what I have learned in a sharp, accessible application that's all about me.

## How to Run
Go to the following URL to examine my submission:
https://69374d0511b1c0600fd1973a--classy-wisp-b63ede.netlify.app

### Home Page
The home page displays the README for this project (which you are reading right now) and includes all the basics for my project template, including logo, header, and footer.

### Projects
I embedded all of the projects from this class into the Projects page. The first four were as easy as copying them into the file structure of this project and adding links to the HTML. The React project posed a challenge and forced me to make some configuration changes in the package.json. I ran `npm run build` to generate a static build of the project, which I was able to include. The only difference is the Product Details pages do not include the image of the product. I regret to say that I could not figure out why those pages could not read the image URL from the JSON after building. Otherwise, all of the projects appear exactly as I submitted them previously.

### Résumé
I reformatted my résumé in a web-friendly format for easy viewing. I also included a link to open a PDF version embedded in the site for downloading. This page was very easy to develop compared to the others, simply translate the data from my résumé into the HTML structure. It was gratifying to restructure some of the pieces to visually flow better in a personalized way that would not work as well on a professional PDF.

### Gallery
The image gallery of my life reads in a JSON file that contains information for various albums that I wanted to include. JavaScript reads through each entry in the albums and formats cards so the user can view them all. Clicking a card will flip it over to reveal a title, description, and date. A fullscreen button will also open up a lightbox to display the image in full, with buttons to navigate between images and albums.
This page was the most tedious to populate, but I deeply enjoyed reliving all the memories from these images.

### About
This page is all about me, my story, and my interests. I share a bit about myself, my wife, my family, and my work. At the bottom, I enjoyed working in some of my favorite movies, TV shows, and video games, complete with cards that link to the IMDb page of each one. Finally, (since Spotify just released the Wrapped playlist for everyone) I embedded my Top 100 Songs from 2025 into the bottom of the page. I was surprised the seamless integration of Spotify's playlist widget; I simply needed a URL.

### Contact
The contact form allows anyone visiting the website to send me a direct message with their name and email. I connected the sending of the message to a Supabase database, through which I can view all the messages sent to me via this contact form. I had to rely extensively on the Internet to figure out how to do this, but it works perfectly. I wrote the code to interface with Supabase in TypeScript and then compiled the JavaScript from that. I included the original TypeScript in the /src-ts folder. In the end, I am pleased with its simplicity.

### Header and Footer
The header includes a V-shaped logo that links back to the home page as well as navigation links to the various pages on the site. The footer also includes links, plus my LinkedIn profile. My favorite part is the Light/Dark mode toggle that switches the color scheme on each page. I occasionally see some undefined behavior in which the screen sometimes flashes white if I navigate to another page in dark mode. I tried to make the site see the dark mode setting before loading the content, which sometimes works. Overall, I am pleased with the overall look and feel of the site. It is simple, but crisp.
