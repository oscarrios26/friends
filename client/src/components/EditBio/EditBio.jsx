import './EditBio.css'
import { useEffect, useState } from "react";
import { updateBio } from "../../services/bio";
import Modal from "react-modal";
Modal.setAppElement("#root");

export default function EditBio({bioData, setTrigger}) {
  const [bio, setBio] = useState({})
  const [modal, setModal] = useState(false)
  
  useEffect(() => {
    if (bioData) {
        setBio(bioData)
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
        setBio({ ...bio, profilePic: reader.result  })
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
      const responce = await updateBio(bio._id, bio)
      setModal(!modal)
      setTrigger((prev)=> !prev)
      return responce
    } catch (error) {
      throw error
    }
  }

  return (
    <div>
      {bio && 
       <button onClick={handleEdit}><i class="fa fa-edit"></i></button>
      }
       <Modal isOpen={modal} className="modal-container">
          <div className="bio-modal-container">
            <div className="close-modal-div">
              <button className="close-pic-btn" onClick={()=>setModal(!modal)}>X</button>
          </div>
          {bio && 
              <form onSubmit={handleSubmit}>
              <div className="form-div">
                Bio
              <select id="gender-select" value={bio.gender} onChange={(e) => setBio({ ...bio, gender: e.target.value })} >
                <option value="">--Gender--</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-Binary</option>
                <option value="other">Other</option>
              </select>
              <select id="relationshipStatus-select" value={bio.relationshipStatus} onChange={(e) => setBio({ ...bio, relationshipStatus: e.target.value })} >
                <option value="">--Relationship Status--</option>
                <option value="single">Single</option>
                <option value="In a relationship">In a relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="separated">Separated</option>
                <option value="widowed">Widowed</option>
              </select>
              <input type="text" className="Country" placeholder="Country" value={bio.country} onChange={(e) => setBio({ ...bio, bio,country: e.target.value })} />
              <input type="text" className="State" placeholder="State" value={bio.state} onChange={(e) => setBio({ ...bio, state: e.target.value })} />
              <input type="text" className="City" placeholder="City" value={bio.city} onChange={(e) => setBio({ ...bio ,city: e.target.value })} />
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
