import { createSlice } from '@reduxjs/toolkit';

export const userslice = createSlice({
    name: 'user',
    initialState: {
        id: "",
        user: {
            name: "",
            dob: "",
            gender: "",
            show_on_profile: false,
            like_to_date: "",
            open_to_date: false,
            find_relation_type: [],


        }
    },
    reducers: {
        setUserId: (state, action) => {
            state.id = action.payload;
        },
        setUser: (state, action) => {
            console.log(action)
            if (action.payload.type == "name") {
                console.log("first name: " + action.payload.data)
                state.user.name = action.payload.data;
            } else if (action.payload.type == "dob") {
                state.user.dob = action.payload.data;
            } else if (action.payload.type == "gender") {
                state.user.gender = action.payload.data;
            } else if (action.payload.type == "show_on_profile") {
                state.user.show_on_profile = action.payload.data;
            }
            else if (action.payload.type == "likeToDate") {
                state.user.like_to_date = action.payload.data;
            }
            else if (action.payload.type == "openToDate") {
                state.user.open_to_date = action.payload.data;
            }
            else if (action.payload.type == "find_relation_type") {
                state.user.find_relation_type = action.payload.data;
            }

        },


    },
});

//actions
export const { setUserId, setUser } = userslice.actions;


export default userslice.reducer;