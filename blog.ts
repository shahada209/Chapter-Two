export interface BlogPost {
   id: number;
   title: string;
   slug: string;
   date: string;
   category: string
   excerpt: string;
   content: string;
 }
  export const blogPosts: BlogPost[] = [
   {
     id: 1,
     title: "Getting Started with Next.js",
     slug: "getting-started-with-nextjs",
     date: "2024-03-15",
     category: "Tallwind",
     excerpt: "Learn the basics of Next.js and start building your first app.",
     content: `
     Next.js is a powerful React framework that makes it easy to build server-side rendered and statically generated web applications.


     Key Features of Next.js:


     - Server-Side Rendering (SSR)
     - Static Site Generation (SSG)
     - File-based Routing
     - API Routes


     In this tutorial, we'll walk through the process of setting up a Next.js project and creating your first pages.
   `
   },

    {
     id: 2,
     title: "CSS Tips and Tricks",
     slug: "css-tips-and-tricks",
     date: "2024-03-20",
     category: "Tips",
     excerpt: "Improve your CSS skills with these handy tips and tricks.",
     content: `
     CSS is gaining powers with recent web evolution. And it is very clever with tricks that were long existing or that
     have emerged. Perhaps tricks shared here will school you with CSS tricks from the depths you were yet to explore.
       1. Draw a triangle using border
       2. Interchange background of an element
       3. Center an element
       4. Pill 💊 shape button
       5. Easily add beautiful loading indicator to your website
       6. Easy dark or light mode
       7. Truncate overflowing text with an ellipsis(...)
       8. Truncate long text to a number of lines
       9. Stop overworking yourself writing top, right, bottom, left
       10. Serve optimized images
     `
   },

   {
     id: 3,
     title: "How To Make Tallwind CSS",
     slug: "how-to-make-tallwind",
     date: "2024-04-20",
     category:"Tallwind",
     excerpt: "Build modern, responsive websites faster with Tailwind CSS",
     content: `Tailwind CSS is a utility-first CSS framework that provides ready-to-use classes to build custom designs quickly, without writing CSS from scratch.
2. Full Setup (Node.js)
For bigger projects:
npm install -D tailwindcss
npx tailwindcss init
3. Why Tailwind?
✔ Fast & efficient
✔ Responsive by default
✔ Fully customizable
✔ Huge community
4. Conclusion
Tailwind makes it easy to build modern, responsive, and clean websites. Use the CDN for quick experiments or the Node.js setup for production projects.`
   },

   {
     id: 4,
     title: "Getting Started with Responsive Web Design",
     slug: "getting-started-with-responsive-web-design",
     date: "2024-06-20",
     category: "CSS",
     excerpt: "Getting Started with Responsive Web Design",
     content: `What is Responsive Web Design? Responsive Web Design (RWD) is a method of building websites that adapt to different screen sizes—from desktops, tablets, to smartphones. The goal is to ensure a consistent and user-friendly experience across all devices.
Why is RWD Important?
✔ Most users access websites via mobile
✔ Improves user experience
✔ Google ranks mobile-friendly sites higher
✔ Saves time (one design for all devices)`
   },
   

];

   
