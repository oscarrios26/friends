import { triggerLike } from "../../services/posts";
import { errorLog } from "../../services/apiConfig"
import type { Post } from "../../screens/Home/Home"
import type { User } from "../../App"

interface LikeProps {
    user: User | null;
    post: Post | null;
    setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Likes({ post, user, setTrigger }: LikeProps) {

    const currentUserId = user?._id;

    const handleLikes = async () => {
        if (!post || !currentUserId) return;
        try {
            const resp = await triggerLike(post._id, currentUserId);
            if (resp) {
                setTrigger(prev => !prev)
            }
        } catch (error: unknown) {
            await errorLog({
                error_message: `An error occurred Likes handleLikes: ${error instanceof Error ? error.message : 'Unknown error'}`,
                user_id: currentUserId || ''
            });
        }
    }

    return (
        <div>
            <button className="like-div" onClick={() => handleLikes()}>
                <i className="fa fa-thumbs-up"></i>
                {(post && post.likes.length) ?? 0}
            </button>
        </div>
    );
}
