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

    const handleLikes = async () => {
        if (!post || !user) return;
        try {
            const resp = await triggerLike(post._id, user._id);
            if (resp) {
                setTrigger(prev => !prev)
            }
        } catch (error: unknown) {
            const userId = user ? user._id : '';
            await errorLog({
                error_message: `An error occurred Likes handleLikes: ${error instanceof Error ? error.message : 'Unknown error'}`,
                user_id: userId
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
