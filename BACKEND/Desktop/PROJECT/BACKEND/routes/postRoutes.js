const express = require("express");
const router = express.Router();
const Post = require("../models/postModel");


const examplePosts = [
  {
    title: "Welcome to SmartPrep",
    content: "This is the first post on SmartPrep. Get ready to learn!",
    author: "Admin",
  },
  {
    title: "MongoDB Tips",
    content: "Learn how to use MongoDB with Node.js and Mongoose.",
    author: "Pawan",
  },
  {
    title: "Express Routing",
    content: "Express makes routing easy and powerful for your backend.",
    author: "SmartPrep Team",
  },
  {
    title: "Getting Started with Node.js",
    content: "A beginner's guide to setting up a Node.js project.",
    author: "Pawan",
  },
  {
    title: "Understanding Mongoose Schemas",  
    content: "Define your data structure with Mongoose schemas.",
    author: "SmartPrep Team",
  },
  {
    title: "Building RESTful APIs",
    content: "Learn how to create RESTful APIs with Express and MongoDB.",
    author: "Pawan",
  },
  {
    title: "Error Handling in Express", 
    content: "Best practices for handling errors in your Express applications.",
    author: "SmartPrep Team",
  },
  {
    title: "Introduction to REST",
    content: "Learn the basics of RESTful APIs and how to use them.",
    author: "SmartPrep Team",
  },
  {
    title: "Getting Started with Node.js",
    content: "A beginner's guide to setting up a Node.js project.",
    author: "Pawan",
  },
  {
    title: "Understanding Mongoose Schemas",
    content: "Define your data structure with Mongoose schemas.",
    author: "SmartPrep Team",
  },
  {
    title: "Building RESTful APIs",
    content: "Learn how to create RESTful APIs with Express and MongoDB.",
    author: "Pawan",
  },
  {
    title: "Error Handling in Express",
    content: "Best practices for handling errors in your Express applications.",
    author: "SmartPrep Team",
  },
  {
    title: "Introduction to REST",
    content: "Learn the basics of RESTful APIs and how to use them.",
    author: "SmartPrep Team",
  },
  {
    title: "Advanced Mongoose Techniques",
    content: "Take your Mongoose skills to the next level.",
    author: "Pawan",
  }
];

// Get all posts on screen if u use /api/posts
router.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }); // Latest first
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//  for the starting Insert example posts (only once) delete in mongodb 
router.get("/example-posts", async (req, res) => {
  try {
    const count = await Post.countDocuments();
    if (count === 0) {
      await Post.insertMany(examplePosts);
      res.send("Example posts inserted!");
    } else {
      res.send(" Example posts already exist.");
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
});


// Update a post by ID
// router.put("/posts/:id", async (req, res) => {
//   try {
//     const { title, content, author } = req.body;
//     const updatedPost = await Post.findByIdAndUpdate(
//       req.params.id,
//       { title, content, author },
//       { new: true, runValidators: true }
//     );

//     if (!updatedPost) {
//       return res.status(404).json({ message: "Post not found" });
//     }

//     res.status(200).json({ message: "Post updated successfully", post: updatedPost });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// //  Delete a post by ID
// router.delete("/posts/:id", async (req, res) => {
//   try {
//     const deletedPost = await Post.findByIdAndDelete(req.params.id);

//     if (!deletedPost) {
//       return res.status(404).json({ message: "Post not found" });
//     }

//     res.status(200).json({ message: " Post deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });






module.exports = router;
