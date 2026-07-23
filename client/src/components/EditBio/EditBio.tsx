import './EditBio.css'
import { useEffect, useState } from "react";
import { editUser } from "../../services/users"
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import Modal from "react-modal";
import AWS from 'aws-sdk'
import type { User } from '../../App';
Modal.setAppElement("#root");

interface EditBioProps {
  mainUserData: User | null;
  setTrigger: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function EditBio({ mainUserData, setTrigger }: EditBioProps) {
  const [userData, setUserData] = useState<User | null>(null)
  const [profilePic, setProfilePic] = useState<File | ''>('')
  const [modal, setModal] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (mainUserData) {
      setUserData(mainUserData)
    }
  }, [mainUserData])

  const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY || '',
    region: process.env.REACT_APP_REGION || ''
  });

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
      if (!mainUserData || !userData) return;
      if (profilePic) {
        if (mainUserData.bio && mainUserData.bio.key) {
          const params = {
            Bucket: "friends-pictures",
            Key: `${mainUserData.bio.key}`
          };
          s3.deleteObject(params, async function (error: unknown, data) {
            if (error) await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: mainUserData._id });
            else return data;
          })
        }
        const params2 = {
          Bucket: 'friends-pictures',
          Key: `${userData.bio.key}`,
          Body: profilePic
        };
        await s3.upload(params2, async function (error: unknown) {
          if (error) await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: mainUserData._id });
        }).promise()

        await editUser(mainUserData._id, { ...userData.bio })
      }
      else {
        await editUser(mainUserData._id, { ...userData.bio })
      }
      setModal(!modal)
      setTrigger((prev) => !prev)
      setLoading(false)
    } catch (error: unknown) {
      const userId = mainUserData ? mainUserData._id : '';
      await errorLog({ error_message: `An error occurred: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: userId });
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
              <select id="gender-select" className="edit-text" value={userData && userData.bio && userData.bio.gender || ""} onChange={(e) => {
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
              <select id="relationshipStatus-select" className="edit-text" value={userData && userData.bio && userData.bio.relationshipStatus || ""} onChange={(e) => {
                setUserData((prev) => {
                  if (!prev) return null;
                  return {
                    ...prev,
                    bio: { ...prev.bio, relationshipStatus: e.target.value }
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
              <input id="files" type="file" accept="image/*" className="edit-text" name={userData && userData.bio && userData.bio.key || ""} onChange={handleFileChange}>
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
