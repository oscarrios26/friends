import './EditBio.css'
import { useEffect, useState } from "react";
import { editUser } from "../../services/users";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function EditBio({bioData, setTrigger}) {
  const [user, setUser] = useState({})
  const [modal, setModal] = useState(false)
  
  useEffect(() => {
    if (bioData) {
        setUser(bioData)
    }
  }, [bioData])
  
    const handleEdit = async() => {
    try {
      setModal(!modal)
    } catch (error) {
      throw error
    }
    }
  
  const handleFileChange = (e) => {
    let file = e.target.files[0]
    function getBase64(file) {
      let reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        setUser({ ...user, bio: { ...user.bio,profilePic: reader.result } })
      };
      reader.onerror = function (error) {
        return error
      };
    }
    getBase64(file)
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const responce = await editUser(user._id, user)
      setModal(!modal)
      setTrigger((prev)=> !prev)
      return responce
    } catch (error) {
      throw error
    }
  }

  return (
    <div>
      {user && 
       <button onClick={handleEdit}><i class="fa fa-edit"></i></button>
      }
       <Modal isOpen={modal} className="modal-container">
          <div className="bio-modal-container">
            <div className="close-modal-div">
              <button className="close-pic-btn" onClick={()=>setModal(!modal)}>X</button>
          </div>
          {user.bio && 
                      <form onSubmit={handleSubmit}>
              <div className="form-div">
                Bio
              <select id="gender-select" value={user.bio.gender} onChange={(e) => setUser({ ...user, bio: { ...user.bio, gender: e.target.value } })} >
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
              <select id="relationshipStatus-select" value={user.bio.relationshipStatus} onChange={(e) => setUser({ ...user, bio: { ...user.bio,relationshipStatus: e.target.value } })} >
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
              <input type="text" className="Country" placeholder="Country" value={user.bio.country} onChange={(e) => setUser({ ...user, bio: { ...user.bio,country: e.target.value } })} />
              <input type="text" className="State" placeholder="State" value={user.bio.state} onChange={(e) => setUser({ ...user, bio: { ...user.bio,state: e.target.value } })} />
              <input type="text" className="City" placeholder="City" value={user.bio.city} onChange={(e) => setUser({ ...user, bio: { ...user.bio,city: e.target.value } })} />
                <label for="files" className="profile-title">Profile Picture</label>
                <input id="files" type="file" accept="image/*" onChange={handleFileChange}>
                </input>
                <button>Submit</button>
              </div>
            </form>
          }

          </div>
      </Modal>
    </div>
  )
}
