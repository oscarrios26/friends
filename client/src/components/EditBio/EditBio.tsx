import styles from './EditBio.module.css';
import { useEffect, useState, useId } from "react";
import { useEditUserMutation, type User } from "../../app/userApi"
import { s3 } from "../../config";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
import { heicTo } from 'heic-to';
import * as Sentry from "@sentry/react";
Modal.setAppElement("#root");

interface EditBioProps {
    mainUserData?: User | undefined;
}

export default function EditBio({ mainUserData }: EditBioProps) {

    const [triggerEditUser, { isLoading }] = useEditUserMutation()

    const [userData, setUserData] = useState<User | null>(null)
    const [profilePic, setProfilePic] = useState<File | ''>('')
    const [modal, setModal] = useState<boolean>(false)
    const [isConverting, setIsConverting] = useState(false);
    const fileInputId = useId();

    useEffect(() => {
        if (mainUserData) {
            setUserData(mainUserData)
        }
    }, [mainUserData])


    const handleEdit = () => {
        setModal((prev) => !prev)
    }
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const isHeic = file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic';

        if (isHeic) {
            setIsConverting(true);
            try {
                const resp = await heicTo({
                    blob: file,
                    type: 'image/jpeg',
                    quality: 0.8
                });
                if (resp) {
                    const convertedFile = new File(
                        [resp],
                        file.name.replace(/\.heic$/i, '.jpg'),
                        { type: 'image/jpeg' }
                    );

                    setProfilePic(convertedFile);

                    if (userData) {
                        setUserData({
                            ...userData,
                            bio: { ...userData.bio, key: convertedFile.name }
                        });
                    }
                }
            } catch (error) {
                Sentry.captureException(error);
            } finally {
                setIsConverting(false);
            }
        } else {
            setProfilePic(file);

            if (userData) {
                setUserData({
                    ...userData,
                    bio: { ...userData.bio, key: file.name }
                });
            }
        }
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (userData) {
            setUserData({
                ...userData,
                bio: { ...userData.bio, [name]: value }
            });
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            if (!userData) return;
            const explicitFileKey = profilePic ? profilePic.name : (userData.bio?.key || '');

            if (profilePic) {
                if (mainUserData?.bio?.key) {
                    const params = {
                        Bucket: "friends-pictures",
                        Key: `${mainUserData.bio.key}`
                    };
                    await s3.deleteObject(params).promise();
                }

                const params2 = {
                    Bucket: 'friends-pictures',
                    Key: explicitFileKey,
                    Body: profilePic
                };

                await s3.upload(params2).promise();
            }

            const updatedBioPayload = {
                ...userData.bio,
                key: explicitFileKey
            };
            await triggerEditUser({ id: userData._id, body: updatedBioPayload }).unwrap();

            setModal(false);
        } catch (error: unknown) {
            Sentry.captureException(error);
        }
    };


    return (
        <div>
            <button onClick={handleEdit} className={styles['bio-btn']}><i className={`fa fa-edit ${styles['edit-profile-bio']}`}></i></button>
            <Modal isOpen={modal} onRequestClose={() => setModal((prev) => !prev)} disableAutoFocus="true" className={styles['modal-container']}>
                <div className={styles['bio-modal-container']}>
                    <div className={styles['close-modal-div']}>
                        <p className={styles['close-bio-btn']} onClick={() => setModal((prev) => !prev)}>X</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className={styles['form-div-bio']}>
                            <p>Bio</p>
                            <select id="gender-select" className={styles['edit-text']} value={(userData?.bio?.gender) || ""} name="gender" onChange={(e) => handleChange(e)} >
                                <option value="">--Gender--</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="non-binary">Non-Binary</option>
                                <option value="other">Other</option>
                            </select>
                            <select id="relationshipStatus-select" className={styles['edit-text']} value={(userData?.bio?.relationship_status) || ""} name="relationship_status" onChange={(e) => { handleChange(e) }}>
                                <option value="">--Relationship Status--</option>
                                <option value="single">Single</option>
                                <option value="In a relationship">In a relationship</option>
                                <option value="married">Married</option>
                                <option value="divorced">Divorced</option>
                                <option value="separated">Separated</option>
                            </select>
                            <input type="text" className={`${styles.State} ${styles['edit-text']}`} placeholder="State" aria-label="state" value={(userData?.bio?.state) || ""} name="state" onChange={(e) => { handleChange(e) }} />
                            <input type="text" className={`${styles.City} ${styles['edit-text']}`} placeholder="City" aria-label="city" value={(userData?.bio?.city) || ""} name="city" onChange={(e) => { handleChange(e) }} />
                            <label htmlFor={fileInputId} className={`${styles['profile-title']} ${styles['edit-text']}`}>Profile Picture</label>
                            <input id="files" type="file" accept="image/*" className={styles['edit-text']} name={(userData?.bio?.key) || ""} onChange={(e) => { handleFileChange(e) }} />
                            <button
                                type="submit"
                                className={styles['bio-btn-submit']}
                                disabled={isLoading || isConverting}
                            >
                                {isLoading || isConverting ? (
                                    <TailSpin
                                        height="15px"
                                        width="75px"
                                        color="red"
                                        ariaLabel="tail-spin-loading"
                                        radius="0"
                                        strokeWidth="4"
                                        visible={true}
                                    />
                                ) : (
                                    "Submit"
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </Modal >
        </div >
    )
}
