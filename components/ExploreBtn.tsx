'use client'
import Image from 'next/image'

const ExploreBtn = () => {
    return(
        <button onClick={()=> console.log('click')}
            type="button"
            id="explore-btn"
            className="mt-7 mx-auto text-gray-400 bg-gray-800 p-3 pl-5 rounded-full opacity-60">
            <a href="#events" className="flex items-center gap-3 justify-center text-lg ">
                explore Events
                <Image  src="/icons/arrow-down.svg" alt="arrow down" width={20} height={10} className="animate-bounce mt-1.5" />
            </a>
        </button>

    )
}
export default ExploreBtn