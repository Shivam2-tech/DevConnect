const Post = require("../models/Post")

async function createPost(req, res) {
    const {
        content
    } = req.body;
    const author = req.user.id;

    const post = await Post.create({
        author,
        content
    })

    res.status(200).json(post, {
        msg: "Content posted Successfully !"
    })
}

async function getPosts(req, res) {
    const posts = await Post.find().populate("author", "username bio profilePicture skills")

    res.json(posts)
}

async function deletePost(req, res) {
    try {
        const postId = req.params.id;
        const userId = req.user.id;

        const deletedPost = await Post.findOneAndDelete({
            _id: postId,
            author: userId
        });

        if (!deletedPost) {
            return res.status(404).json({
                msg: "Post not found or you are not the owner"
            });
        }

        res.status(200).json({
            msg: "Post deleted successfully",
            post: deletedPost
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function updatePost(req, res) {
    try {
        const postId = req.params.id;
        const userId = req.user.id;
        const content = req.body.content

        const updatedPost = await Post.findOneAndUpdate({
            _id: postId,
            author: userId
        }, {
            content: content
        }, {
            new: true
        });

        if (!updatedPost) {
            return res.status(404).json({
                msg: "Post not found or you are not the owner"
            });
        }

        res.status(200).json({
            msg: "Post Updated successfully",
            post: updatedPost
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

async function likePost(req, res) {
    try {
        const postId = req.params.id;
        const userId = req.user.id;

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                msg: "Post not found"
            });
        }

        const alreadyLiked = post.likes.some(x => x.toString() === userId);

        if (alreadyLiked) {
            post.likes = post.likes.filter(x => x.toString() !== userId);
        } else {
            post.likes.push(userId);
        }

        await post.save();

        res.status(200).json({
            msg: alreadyLiked ? "Post Unliked" : "Post Liked",
            likes: post.likes
        })

    } catch (error) {
        console.log(error);

        res.status(500).json({
            msg: "Server error"
        });
    }
}

module.exports = {
    createPost,
    getPosts,
    deletePost,
    updatePost,
    likePost
}