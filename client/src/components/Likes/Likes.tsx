import { useTriggerLikeMutation } from "../../app/userApi";
import type { Post } from "../../app/userApi"
import type { User } from "../../app/userApi"

interface LikeProps {
    user?: User | undefined
    post: Post | undefined;
}

export default function Likes({ post, user }: LikeProps) {
    const [triggerLikes] = useTriggerLikeMutation()

    const handleLikes = async () => {
        if (!post?._id || !user) return;
        try {
            await triggerLikes({ id: post._id, user_id: user._id });
        } catch (error: unknown) {
        }
    }
    return (
        <div>
            <button className="like-div" onClick={() => handleLikes()}>
                <i className="fa fa-thumbs-up"></i>
                {(post && post.likes?.length) ?? 0}
            </button>
        </div>
    );
}
