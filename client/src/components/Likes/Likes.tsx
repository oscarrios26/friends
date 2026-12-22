import styles from './Likes.module.css';
import { useTriggerLikeMutation } from "../../app/userApi";
import type { Post, User } from "../../app/userApi"
import * as Sentry from "@sentry/react";

interface LikeProps {
    user: User | undefined
    post: Post | undefined;
}

export default function Likes({ post, user }: LikeProps) {
    const [triggerLikes] = useTriggerLikeMutation()

    const handleLikes = async () => {
        if (!post?._id || !user) return;
        try {
            await triggerLikes({ id: post._id, user_id: user._id });
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }
    return (
        <div>
            <button className={styles["like-div"]} onClick={() => handleLikes()}>
                <i className={`fa fa-thumbs-up ${styles["fa-thumbs-up"]}`}></i>
                {(post && post.likes?.length) ?? 0}
            </button>
        </div>
    );

}
