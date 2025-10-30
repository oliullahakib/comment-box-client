import React from 'react';
import { toast } from 'react-toastify';

const CommentCard = ({ comment, comments, setComments,setCommentValue }) => {
    const handleDelete = (id) => {
        fetch(`http://localhost:3000/comment/${id}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                if (data.deletedCount) {
                    const remaining = comments.filter(comment => comment._id !== id);
                    setComments(remaining);
                    toast.success("Comment Deleted")
                }

            })
    }
    const handleEdit =(comment,id)=>{
        setCommentValue(comment);
        fetch(`http://localhost:3000/comment/${id}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                if (data.deletedCount) {
                    const remaining = comments.filter(comment => comment._id !== id);
                    setComments(remaining);
                }

            })
    }
    return (
        <div>
            <div className="card w-96 card-sm">
                <div className="card-body">
                    <div className='flex gap-2'>
                        <img className='w-10 rounded-full' src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3407.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
                        <h2 className="card-title">Guest</h2>
                    </div>
                    <p className='text-start mt-3 pl-3'>{comment.comment}</p>
                    <div className="justify-end card-actions">
                        <button onClick={()=>handleEdit(comment.comment,comment._id)} className="btn btn-primary">Edit</button>
                        <button onClick={() => handleDelete(comment._id)} className="btn btn-primary">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommentCard;