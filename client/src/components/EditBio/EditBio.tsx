import './EditBio.css'
import { useEffect, useState } from "react";
import { editUser } from "../../services/users"
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import type { User } from '../../App';
import Modal from "react-modal";
import AWS from 'aws-sdk'
Modal.setAppElement("#root");

interface EditBioProps {
  mainUserData: User | null;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
}

const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
  secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
  region: process.env.REACT_APP_REGION || ''
});

export default function EditBio({ mainUserData, setRerender, setTrigger }: EditBioProps) {
  const [userData, setUserData] = useState<User | null>(null)
  const [profilePic, setProfilePic] = useState<File | ''>('')
  const [modal, setModal] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false);

  const mainUserId = mainUserData?._id;

  useEffect(() => {
    if (mainUserData) {
      setUserData(mainUserData)
    }
  }, [mainUserId])


  const handleEdit = () => {
    setModal(!modal)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let file = e.target.files?.[0];
    if (file) {
      setProfilePic(file)
      userData &&
        setUserData({
          ...userData, bio: { ...userData.bio, key: file.name }
        })
    }
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true)
    try {
      if (!mainUserId || !userData?._id) return;
      if (profilePic) {
        if (mainUserData.bio && mainUserData.bio.key) {
          const params = {
            Bucket: "friends-pictures",
            Key: `${mainUserData.bio.key}`
          };
          await s3.deleteObject(params).promise()
        }
        const params2 = {
          Bucket: 'friends-pictures',
          Key: `${userData.bio.key}`,
          Body: profilePic
        };

        s3.upload(params2, function (error: Error | null, data: any) {
          if (error) {
            console.error('Error uploading file:', error)
          } else {
            console.log('File uploaded successfully:', data);
          }
        });

        await editUser(mainUserId, { ...userData.bio })

      }
      else {
        await editUser(mainUserId, { ...userData.bio })
      }
      setModal(!modal)
      setRerender((prev) => !prev)
      setTrigger((prev) => !prev)
      setLoading(false)
      console.log('User bio updated successfully');
    } catch (error: unknown) {
      await errorLog({ error_message: `An error occurred EditBio handleSubmit: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: mainUserId || '' });
    }
  }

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
              <button className='bio-btn-submit'>{loading ? <TailSpin
                height="15px"
                width="75px"
                color="red"
                ariaLabel="tail-spin-loading"
                radius="0"
                strokeWidth="4"
                visible={true} />
                : "Submit"
              }</button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  )
}
