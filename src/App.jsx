import { useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { fetchPosts } from './store/postsSlice.js'
import PostList from './components/PostList.jsx'
import PostPagination from './components/Pagination.jsx'

export default function App() {
    const dispatch = useDispatch();
    const {loading} = useSelector((state) => state.posts);
  

    useEffect(() => {
       setTimeout(() => {
           dispatch(fetchPosts());
       }, 5000);
    }, [dispatch]);

    return (
      <div className='container'>
        <h2 className='text-center'>Posts </h2>
        {loading ? <h3 className='text-center'>Loading...</h3> : (
          <>
            <PostList  />
            <PostPagination />
          </>
        )}
      </div>
    );
}
