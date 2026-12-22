import styles from './DeleteButton.module.css';
import { useDeletePostMutation } from "../../app/userApi"
import { s3 } from "../../config";
import * as Sentry from "@sentry/react";

interface DeleteButtonProps {
    postId: string | undefined;
    s3Img: string | undefined;
}

export default function DeleteButton({ postId, s3Img }: DeleteButtonProps) {
    const [triggerDeletePost] = useDeletePostMutation()

    const handleClick = async () => {
        if (!postId) return;
        try {
            if (s3Img) {
                const resp = await triggerDeletePost(postId)
                if (resp) {
                    const params = {
                        Bucket: "friends-pictures",
                        Key: `${s3Img}`
                    };
                    await s3.deleteObject(params).promise()
                }
            }
            else {
                await triggerDeletePost(postId)
            }
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    }

    return (
        <div>
            <button className={styles["delete-post-btn"]} onClick={handleClick}>X</button>
        </div>
    )

}