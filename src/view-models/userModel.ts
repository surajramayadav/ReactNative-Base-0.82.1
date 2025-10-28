import { useDispatch, useSelector } from 'react-redux'
import { setUserId } from '../redux/slice/userSlice'

export default function userModel() {
    const { id, user } = useSelector((state: any) => state.user)
    const dispatch = useDispatch()

    const SetUserId = (id: any) => {
        dispatch(setUserId(id))
    }
    return { SetUserId, id, user, dispatch }
}