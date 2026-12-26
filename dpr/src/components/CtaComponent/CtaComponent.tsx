import { DetailsPageItem } from '@/Types/page'
import React from 'react'
import { ThemedView } from '../themed-view'
import CustomButton from '../CustomButton/CustomButton'
import { navigate } from '@/services/navigation'

const CtaComponent = ({ section }: { section: DetailsPageItem }) => {

    return (
        <ThemedView className='bg-none flex-row gap-3 m-2'>
            {
                section && section.cta && section.cta.map((btn) => {
                    const watchNow = btn.id.toLowerCase() === "watchnow";
                    return (
                        <CustomButton btnText={btn.btnText} className='bg-slate-400 p-2 rounded-lg' textClassName='text-black' onPressCallBack={() => { watchNow ? navigate({ type: "player", id: "1" }) : () => { /* i will add watchlater logic later */} }} key={btn.id} />
                    )
                })
            }
        </ThemedView>
    )
}

export default CtaComponent
