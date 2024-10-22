import './EditBio.css'
import { useEffect, useState } from "react";
import {editUser} from "../../services/users"
import Modal from "react-modal";
import AWS from 'aws-sdk'
Modal.setAppElement("#root");

export default function EditBio({mainUserData, setTrigger}) {
  const [userData, setUserData] = useState({})
  const [profilePic, setProfilePic] = useState('')
  const [modal, setModal] = useState(false)
  
  useEffect(() => {
    if (mainUserData){
      setUserData(mainUserData)
    }
  }, [mainUserData])

    const s3 = new AWS.S3({
    accessKeyId: process.env.REACT_APP_ACCESS_KEY_ID,
    secretAccessKey: process.env.REACT_APP_SECRET_ACCESS_KEY,
    region: process.env.REACT_APP_REGION
    });
  
    const handleEdit = () => {
      setModal(!modal)
    }
  
  const handleFileChange = (e) => {
    let file = e.target.files[0]
    setProfilePic(file)
    setUserData({ ...userData, bio :{ ...userData.bio, key: file.name }
})
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try { 
      if (profilePic) {
        if ( mainUserData.bio && mainUserData.bio.key) {
          let params = {
      Bucket: "friends-pictures", 
      Key: `${mainUserData.bio.key}`  
    };
   s3.deleteObject(params, function(err, data) {
   if (err) console.log(err, err.stack); 
   else     console.log(data);           
   })
        }
        const params2 = {
        Bucket: 'friends-pictures',
        Key: `${userData.bio.key}`,
        Body: profilePic
    };
      await s3.upload(params2, function(error, data) {
        if (error) console.log(error)
        console.log(`File uploaded successfully`)
      }).promise()
      
      await editUser(mainUserData._id, {...userData, bio:{...userData.bio}})
      }
      else {
        await editUser(mainUserData._id, {...userData, bio:{...userData.bio}})
      }
      setModal(!modal)
      setTrigger((prev) => !prev)
    } catch (error) {
      throw error
    }
  }

  return (
    <div>
       <button onClick={handleEdit} className='bio-btn'><i class="fa fa-edit edit-profile-bio"></i></button>
       <Modal isOpen={modal} className="modal-container">
          <div className="bio-modal-container">
            <div className="close-modal-div">
              <button className="close-pic-btn" onClick={()=>setModal(!modal)}>X</button>
          </div>
              <form onSubmit={handleSubmit}>
              <div className="form-div">
                Bio
                <select id="gender-select" value={userData.bio && userData.bio.gender} onChange={(e) => setUserData({ ...userData, bio: { ...userData.bio, gender: e.target.value } })} >
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
                <select id="relationshipStatus-select" value={userData.bio && userData.bio.relationshipStatus} onChange={(e) => setUserData({ ...userData, bio: { ...userData.bio,relationshipStatus: e.target.value } })} >
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
                <input type="text" className="Country" placeholder="Country" value={userData.bio && userData.bio.country} onChange={(e) => setUserData({ ...userData, bio: { ...userData.bio,country: e.target.value } })} />
                <input type="text" className="State" placeholder="State" value={userData.bio && userData.bio.state} onChange={(e) => setUserData({ ...userData, bio: { ...userData.bio,state: e.target.value } })} />
                <input type="text" className="City" placeholder="City" value={userData.bio && userData.bio.city} onChange={(e) => setUserData({ ...userData, bio: { ...userData.bio,city: e.target.value } })} />
                <label for="files" className="profile-title">Profile Picture</label>
                <input id="files" type="file" accept="image/*" name={userData.bio && userData.bio.key} onChange={handleFileChange}>
                </input>
                <button className='bio-btn-submit'>Submit</button>
              </div>
            </form>
          </div>
      </Modal>
    </div>
  )
}
