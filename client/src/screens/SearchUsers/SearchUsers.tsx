import "./SearchUsers.css"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { updateFollowing, updateFollowed, getSearchUsers } from "../../services/users";
import { errorLog } from "../../services/apiConfig";
import { TailSpin } from "react-loader-spinner";
import type { User } from "../../App";
import Layout from '../../components/Layout/Layout'

interface SearchUsersProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setRerender: React.Dispatch<React.SetStateAction<boolean>>;
}

interface SearchResult extends User {
  following_status?: boolean;
}
export default function SearchUsers({ user, setUser, setRerender }: SearchUsersProps) {
  const routerParams = useParams<{ first: string; last: string; userId: string }>();
  const s3Url = process.env.REACT_APP_WS_PREFIX
  const currentUserId = user?._id;
  const searchFirst = routerParams.first;
  const searchLast = routerParams.last;


  const [users, setUsers] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [trigger, setTrigger] = useState<boolean>(false);

  useEffect(() => {
    if (!currentUserId || !searchFirst || !searchLast) return;

    const fetchUsers = async () => {
      try {
        const searchResults = await getSearchUsers(searchFirst, searchLast, currentUserId);
        if (searchResults) {
          setUsers(searchResults);
        }
      } catch (error: unknown) {
        await errorLog({
          error_message: `An error occurred on SearchUsers fetchUsers: ${error instanceof Error ? error.message : 'Unknown error'
            }`,
          user_id: currentUserId
        });
      }
    };

    fetchUsers();
  }, [currentUserId, searchFirst, searchLast, trigger]);

  const handleClick = async (usr: User) => {
    try {
      if (!currentUserId || !user || !usr._id) return;
      setLoading(true)
      const friend = {
        first_name: usr.first_name,
        last_name: usr.last_name,
        profile_pic: usr.bio && usr.bio.key || "",
        user_id: usr._id
      }
      const resp = await Promise.all([updateFollowing(currentUserId, friend), updateFollowed(usr._id, {
        first_name: user.first_name,
        last_name: user.last_name,
        profile_pic: user.bio && user.bio.key || "",
        user_id: currentUserId
      })])
      if (resp) {
        setTrigger((prev) => !prev)
      }
    } catch (error: unknown) {
      await errorLog({ error_message: `An error occurred on SearchUsers handleClick: ${error instanceof Error ? error.message : 'Unknown error'}`, user_id: user?._id || '' });
    } finally {
      setLoading(false)
    }
  }


  if (user?._id === routerParams.userId) {
    return (
      <Layout user={user} setUser={setUser} setRerender={setRerender} >
        <div className="parent-search">
          <div className="search-container">
            <div className="search-users-div">
              {
                <>
                  <div className="user-avatar">
                    {
                      user && user.bio && user.bio.key ?
                        <img src={`${s3Url}/${user.bio.key}`} alt="avatar" className="user-picture" />
                        :
                        <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
                    }
                    {user && <Link to={`/profile/${user._id}`}>
                      <p className="search-username">{`${user.first_name} ${user.last_name}`}</p>
                    </Link>}
                  </div>
                  <div className="btn-div">
                    <button className="following-btn" disabled>Add friend</button>
                  </div>
                </>
              }
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout user={user} setUser={setUser} setRerender={setRerender} >
      <div className="parent-search">
        <div className="search-container">
          {users.map(usr => (
            <div className="search-users-div" key={usr._id}>
              {
                <>
                  <div className="user-avatar">
                    {
                      usr.bio && usr.bio.key ?
                        <img src={`${s3Url}/${usr.bio.key}`} alt="avatar" className="user-picture" />
                        :
                        <img src={`https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png`} alt="avatar" className="user-picture" />
                    }
                    <Link to={`/profile/${usr._id}`}>
                      <p className="search-username">{`${usr.first_name} ${usr.last_name}`}</p>
                    </Link>
                  </div>
                  <div className="btn-div">
                    {
                      usr._id !== user?._id &&
                        usr.following_status ?
                        <button className="following-btn" disabled>Following</button>
                        :
                        <button className="add-friend-btn" onClick={() => handleClick(usr)}>{loading ? <TailSpin
                          height="19px"
                          width="66px"
                          color="red"
                          ariaLabel="tail-spin-loading"
                          radius="0"
                          strokeWidth="4"
                          visible={true} />
                          : "Add friend"}</button>
                    }
                  </div>
                </>
              }
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}