
export type userData = {
    age: string
    city: string
    country_code: string
    email: string
    name: string
    phone_number: string
    _id: string
    find_relation_type: string
    gender: { type: string, show_on_profile: boolean }
    photo: { url: string, _id: string }[]
    interest:string
    like_to_date:{type:string,open_to_date:boolean}

}

