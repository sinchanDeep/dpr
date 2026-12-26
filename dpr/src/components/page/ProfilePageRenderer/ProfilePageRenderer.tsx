
import { ThemedView } from '@/components/themed-view'
import { profilePageRegistry } from './ProfilePageRegistry'

const ProfilePageRenderer = ({ data } : { data : any[]}) => {
  return (
    <ThemedView className='flex-col'>
        {/* {
            data.map((item,index) => {
                const component = profilePageRegistry[item.type];   
                return(

                )
            })
        } */}
    </ThemedView>
  )
}

export default ProfilePageRenderer