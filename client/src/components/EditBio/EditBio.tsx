import './EditBio.css'
import { useEffect, useState } from "react";
import { useEditUserMutation, type User } from "../../app/userApi"
import { s3 } from "../../config";
import { TailSpin } from "react-loader-spinner";
import { heicTo } from 'heic-to';
import Modal from "react-modal";
Modal.setAppElement("#root");

interface EditBioProps {
    mainUserData: User | null;
    setRerender: React.Dispatch<React.SetStateAction<boolean>>;
    setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function EditBio({ mainUserData, setRerender, setTrigger }: EditBioProps) {

    const [triggerEditUser] = useEditUserMutation()
    const [userData, setUserData] = useState<User | null>(null)
    const [profilePic, setProfilePic] = useState<File | ''>('')
    const [modal, setModal] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false);
    const [converting, setConverting] = useState<boolean>(false);


    const mainUserId = mainUserData?._id;

    useEffect(() => {
        if (mainUserData) {
            setUserData(mainUserData)
        }
    }, [mainUserId])


    const handleEdit = () => {
        setModal(!modal)
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const isHeic = file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic';
        if (isHeic) {
            setConverting(true);
            try {
                const resp = await heicTo({
                    blob: file,
                    type: 'image/jpeg',
                    quality: 0.8
                });
                if (resp) {
                    const convertedFile = new File(
                        [resp],
                        file.name.replace(/\.heic\$/i, '.jpg'),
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
            } finally {
                setConverting(false);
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

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (!mainUserId || !userData?._id) return;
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
            await triggerEditUser({ id: mainUserId, body: updatedBioPayload });

            setModal(false);
            setRerender((prev) => !prev);
            setTrigger((prev) => !prev);
        } catch (error: unknown) {
        } finally {
            setLoading(false);
        }
    };


    return (
        <div>
            <button onClick={handleEdit} className='bio-btn'><i className="fa fa-edit edit-profile-bio"></i></button>
            <Modal isOpen={modal} disableAutoFocus="true" className="modal-container">
                <div className="bio-modal-container">
                    <div className="close-modal-div">
                        <p className="close-bio-btn" onClick={() => setModal(!modal)}>X</p>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="form-div-bio">
                            <p>Bio</p>
                            <select id="gender-select" className="edit-text" value={(userData && userData.bio && userData.bio.gender) || ""} onChange={(e) => {
                                setUserData((prev) => {
                                    if (!prev) return null;
                                    return {
                                        ...prev,
                                        bio: { ...prev.bio, gender: e.target.value }
                                    };
                                });
                            }} >
                                <option value="">--Gender--</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="non-binary">Non-Binary</option>
                                <option value="other">Other</option>
                            </select>
                            <select id="relationshipStatus-select" className="edit-text" value={(userData && userData.bio && userData.bio.relationship_status) || ""} onChange={(e) => {
                                setUserData((prev) => {
                                    if (!prev) return null;
                                    return {
                                        ...prev,
                                        bio: { ...prev.bio, relationship_status: e.target.value }
                                    };
                                });
                            }}>
                                <option value="">--Relationship Status--</option>
                                <option value="single">Single</option>
                                <option value="In a relationship">In a relationship</option>
                                <option value="married">Married</option>
                                <option value="divorced">Divorced</option>
                                <option value="separated">Separated</option>
                                <option value="widowed">Widowed</option>
                            </select>
                            <input type="text" className="State edit-text" placeholder="State" onChange={(e) => {
                                setUserData((prev) => {
                                    if (!prev) return null;
                                    return {
                                        ...prev,
                                        bio: { ...prev.bio, state: e.target.value }
                                    };
                                });
                            }} />
                            <input type="text" className="City edit-text" placeholder="City" onChange={(e) => {
                                setUserData((prev) => {
                                    if (!prev) return null;
                                    return {
                                        ...prev,
                                        bio: { ...prev.bio, city: e.target.value }
                                    };
                                });
                            }} />
                            <label htmlFor="files" className="profile-title edit-text">Profile Picture</label>
                            <input id="files" type="file" accept="image/*" className="edit-text" name={(userData && userData.bio && userData.bio.key) || ""} onChange={handleFileChange}>
                            </input>
                            <button
                                type="submit"
                                className="bio-btn-submit"
                                disabled={loading || converting}
                            >
                                {converting ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                                        <TailSpin
                                            height="15px"
                                            width="15px"
                                            color="red"
                                            ariaLabel="tail-spin-loading"
                                            radius="0"
                                            strokeWidth="4"
                                            visible={true}
                                        />
                                        <span style={{ fontSize: '8px', fontWeight: '500' }}>Converting to jpeg...</span>
                                    </div>
                                ) : loading ? (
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
            </Modal>
        </div>
    )
}
