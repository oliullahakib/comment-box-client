import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';
import CommentCard from './CommentCard';

const Comments = () => {
    const initialComments = useLoaderData();
    const [comments, setComments] = useState(initialComments);
    const [commentValue, setCommentValue] = useState("")
    const handleComment = (e) => {
        e.preventDefault()
        const comment = e.target.comment.value;
        fetch("http://localhost:3000/comments", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({ comment })
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    const commentObj = { _id: data.insertedId, comment }
                    setComments([...comments, commentObj]);
                    e.target.reset()
                    setCommentValue("")
                    toast.success("Comment Added")
                }
            })
    }
    return (
        <div>
            <form onSubmit={handleComment} className='flex flex-col justify-center items-center'>
                <textarea defaultValue={commentValue} name='comment' placeholder="Comment" className="textarea textarea-primary"></textarea>
                <input className='btn bg-white text-black mt-3' type="submit" value="Comment" />
            </form>
            <div className='flex justify-center mt-5'>
                <h2 className='text-2xl'>All Comments({comments.length})</h2>
                <div className='mt-5'>
                    {
                        comments.length === 0
                            ?
                            <div className='mt-5'>
                                <p className='text-gray-500 text-2xl'>No Comments Avaiable</p>
                            </div>
                            : comments.map(comment => <CommentCard
                                key={comment._id}
                                comment={comment}
                                comments={comments}
                                setComments={setComments}
                                setCommentValue={setCommentValue}
                            />)
                    }
                </div>
            </div>
        </div>
    );
};

export default Comments;