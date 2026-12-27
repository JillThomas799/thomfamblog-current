import Image from 'next/image'
import Link from 'next/link'

import SnowmanShakerDisplay from './snowmanshakerdisplay';
import AdventCalendar from '/public/imagesresized/AdventCalendar.jpg';
import CatAdvent from '/public/imagesresized/CatAdvent.jpg';
import ChristmasTree2026 from '/public/imagesresized/ChristmasTree2026.jpg';
import VolunteerChristmasDInner from '/public/imagesresized/VolunteerChristmasDInner.jpg';
import RHSHydeHall14122026Titled from '/public/imagesresized/RHSHydeHall14122026Titled.jpg';
import LennieCollapsedTitled from '/public/imagesresized/LennieCollapsedTitled.jpg';



export default function December2026() {
  return (  <div>
 <div className="bg-black border-solid border-4 border- border-[#CAA906]  mb-28"> {/*December block background*/}
 
   <div>
   <div className="text-white text-center font-semibold text-2xl p-4 bg-[#2E1060] border-solid border-4 border-[#CAA906] m-2">December 2026 </div> 
        <div className="block relative mt-[70%] mb-[135%] lg:mt-[30%]  md:scale-[65%]  lg:mb-[60%] lg:scale-80 text-center 
        text-[1.75em] font-bold width-full height-full ">
            <SnowmanShakerDisplay /></div>   

      
              
        <div className="mb-20"> 
      <div className="flex flex-col max-w-full leading-1.5 pr-3 pl-3 sm:p-2 md:p-2 lg:p-2 m-4 border-gray-800 border-solid border-2 bg-[#CAA906] ">
         <div className="text-md md:text-lg max-w-full font-normal text-white text-center dark:text-white justify-center items-center">
        <div className="text-center text-white font-normal border-black border-solid border-2 mr-1 ml-1 mb-4 mt-4 px-4 py-4 bg-[#2E1060]">
         It is December 2026 and we have resurrected one of our favourite blog animation displays, the snowstorm shaker snowman. Click on the snowman shaker display above to activate the snow storm.
         <br />
         <br />
         There is plenty going on this month as we continue to work at the Tullie Museum and Art Gallery in Carlisle one morning a week as gallery engagers and have settled quite well into our respective roles now. It is the Volunteers Christmas dinner this month, so we are looking forward to attending that.
         <br />
         <br />
         As usual, we will be heading down South to London and the South East to see relatives, undertake our first visit to the Bayeux tapestry in London and go out for Christmas lunch and seasonal cheer before returning back for Christmas with the family back home. Elena is meeting up with Willow's family this Christmas in Yorkshire, so it will be ourselves and Harry for Christmas back here
          <br />
         <br />
         <Image
                  src={ AdventCalendar }
                  className="block ml-auto mr-auto h-auto w-[100%] md:w-[75%] lg:w-[60%] border-solid border-black-400 border-4 mt-1 mb-11 rounded-[70%] transform transition hover:scale-150"
                  alt="Photo of Advent Calendar"
                />
                <div className="flex flex-col mr-[10%] ml-[10%] bg-[#CAA906] border-solid border-black border-2 text-white font-semibold items-center mb-8 p-4">The advent calendar is marking the 1st day of Christmas.</div>

                <Image
                  src={ CatAdvent }
                  className="block ml-auto mr-auto h-auto w-[100%] md:w-[75%] lg:w-[60%] border-solid border-black-400 border-4 mt-1 mb-11 rounded-[70%] transform transition hover:scale-150"
                  alt="Photo of Lennie's advent calendar."
                />
                 <div className="flex flex-col mr-[10%] ml-[10%] bg-[#CAA906] border-solid border-black border-2 text-white font-semibold items-center mb-8 p-4">Even Lennie has an advent calendar this year.....</div>

                <Image
                  src={ ChristmasTree2026 }
                  className="block ml-auto mr-auto h-auto w-[100%] md:w-[75%] lg:w-[60%] border-solid border-black-400 border-4 mt-1 mb-6 rounded-[70%] transform transition hover:scale-150"
                  alt="Photo of Christmas Tree 2026"
                />
                <div className="flex flex-col mr-[10%] ml-[10%] bg-[#CAA906] border-solid border-black border-2 text-white font-semibold items-center mb-8 p-4">The Christmas tree is up. </div>
          </div>{" "}
      </div>{/*End of individual dated entry photo album block*/} 
           </div> {/*End of news content block*/}
           </div> {/*End of individual dated entry design and color template block*/}  

           <div className="mb-20"> 
      <div className="flex flex-col max-w-full leading-1.5 sm:p-2 md:p-2 lg:p-2 m-4 border-gray-800 border-solid border-2 bg-[#CAA906]">
         <div className="text-md md:text-lg max-w-full font-semibold text-white text-center dark:text-white justify-center items-center">
        <div className="font-semibold py-2 px-12 text-white text-center dark:text-white"> 2nd December 2026</div> {/*End of news date block*/} 
         <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]">Tullie Museum and Art Gallery Volunteers' Christmas Dinner</div> {/*End of news header block*/}
        <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]"> 
          It was the long-awaited volunteers' Christmas dinner at the Tullie today, where the museum puts on a dinner as a thank you to all their volunteers, both front and back of house.
  <br />
         <br />
         Fortunately, we have already got to know some of the volunteers whom we meet on a Wednesday a bit, so we all sat together. There were in addition many new faces.
          <br />
         <br />
         It was an enjoyable meal and everyone seemed to have a good time.
           <br />
         <br />

          <Image
                  src={ VolunteerChristmasDInner }
                  className="block ml-auto mr-auto h-auto w-[100%] md:w-[75%] lg:w-[60%] border-solid border-black-400 border-4 mt-1 mb-6 rounded-[70%] transform transition hover:scale-150"
                  alt="Photo of the volunteers at the Christmas dinner"
                />
                <div className="flex flex-col mr-[10%] ml-[10%] bg-[#CAA906] border-solid border-black border-2 text-white font-semibold items-center mb-8 p-4">The Volunteers' Christmas Dinner. </div>
          </div>{" "}
  </div>
      </div>
      </div>
      
       <div className="mb-20"> 
      <div className="flex flex-col max-w-full leading-1.5 sm:p-2 md:p-2 lg:p-2 m-4 border-gray-800 border-solid border-2 bg-[#CAA906]">
         <div className="text-md md:text-lg max-w-full font-semibold text-white text-center dark:text-white justify-center items-center">
        <div className="font-semibold py-2 px-12 text-white text-center dark:text-white"> 12th - 16th December 2026</div> {/*End of news date block*/} 
         <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]">Pre-Christmas visit down South visiting friends and relatives, including a visit to the Bayeux Tapestry.</div> {/*End of news header block*/}
        <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]"> 
          Yes, it is that time of year again, time for the annual pre-Christmas trip down south seeing friends and relatives, this year with an additional excitement thrown in, as it included our first permitted trip to see the visiting Bayeux Tapestry at the British Museum in London.
           <br />
         <br />
         We started  our trip by calling in to see our friends Moira and Geoff in Cheshire as we traveled en route south, which was great, as it was an opportunity to catch up on respective news and eat home-baked mince pies.
         <br />
         <br />
         Then we headed off to stay with Bernard's dad. On the Sunday, Bernard's brother was coming over and we had all booked to go out to a popular local gastro-pub for Sunday lunch. However, when we arrived at the said pub, the car park was absolutely overflowing and there was nowhere to park. It looked like at any minute there was going to be a 'road-rage' incident in the car park. When we eventually got parked nearby and entered the pub, it turned out they had cancelled the booking just after we had made it and so we were not on the list and the pub was full! At this point, we decided it would not have been so pleasant anyway, being so busy and noisy and we decided to decamp to the local Waitrose, buy steaks, chips, vegetables for the main course and Christmas pudding and custard for dessert and we returned back to the house, to rustle up a delicious, relaxing dinner within 30 minutes, which everyone enjoyed, so all was well in the end.
         <br />
         <br />
         On the Monday, we had Christmas lunch booked with Jill's brother and his wife at RHS Garden Hyde Hall, which is where we have been for Christmas lunch the past couple of years and it has always been a pleasant occasion. This year, we had invited Bernard's dad, who was happy to join us. It was a very pleasant meal and a chance to look at the garden afterwards.
         <br />
         <br />
         On the Tuesday, it was our long-awaited trip to see the Bayeux tapestry at the British Museum in London. It has been a phenomenally popular event, and extremely difficult to get tickets, so we were very lucky to be able to use our British Museum membership priority booking to acquire tickets for 2 permitted visits. Even so Jill was in a 9-hour booking queue online with 9000 other people! The tapestry however is well worth seeing. We would recommend 2 books to read beforehand, if you have the opportunity to go to the exhibition. The first is <Link href="https://www.amazon.co.uk/Pocket-Bayeux-Tapestry-Emily-Winkler/dp/1851246932" target="_blank" className="underline decoration-[#E6871A] text-[#E6871A] font-semibold" >Pocket Bayeux Tapestry</Link> by Emily A. Winkler and the second is <Link href="https://www.amazon.co.uk/Story-Bayeux-Tapestry-Unravelling-Conquest/dp/0500299226" target="_blank" className="underline decoration-[#E6871A] text-[#E6871A] font-semibold" >The Story of the Bayeux Tapestry: Unravelling the Norman Conquest</Link> by Michael Lewis. In spite of the various grumbles by some earlier visitors to the exhibition about no audio track, queues, timing etc, most of these problems do now seem to have been addressed. We had been advised that there is no point turning up earlier as you will only be allowed entry to the exhibition at precisely the time stated on your ticket, and this advice proved useful. 
         <br />
         <br />
         On the Wednesday, we set off on our return journey home, calling to see Jill's aunt en route who had unfortunately fallen and fractured her wrist several weeks previously. It was good to be able to have the opportunity to call by.
         <br />
         <br />
         <div className="flex flex-col bg-[#CAA906] border-solid border-2 border-black pb-2 pt-2 mr-[0%] ml-[0%] mt-5 mb-4  justify-center text-center">
                <div className="m-4 p-2 md:p-4 font-semibold  border-solid border-black border-2 bg-[#2E1060]">Click on the image below to open the album of our visit down South and to the Bayeux Tapestry.
                  <br /> <br />
                  The individual comments on the photos will take you through the full story of our experience.
                </div>
                <br />
                <br />
                <Link
                  href="https://photos.app.goo.gl/Q9AAGmkVX2RDt24VA"
                  target="_blank"
                >
                  <Image
                    src={RHSHydeHall14122026Titled}
                    className="block ml-auto mr-auto h-auto w-[90%] md:w-[70%] lg:w-[60%] border-solid border-black border-2 mt-1 mb-11 rounded-[70%]"
                    alt="Photo of 2026 Christmas lunch at RHS Garden Hyde Hall"
                  />
                </Link>
                </div>
          </div>{" "}
  </div>  
      </div>



       <div className="mb-20"> 
      <div className="flex flex-col max-w-full leading-1.5 sm:p-2 md:p-2 lg:p-2 m-4 border-gray-800 border-solid border-2 bg-[#CAA906]">
         <div className="text-md md:text-lg max-w-full font-semibold text-white text-center dark:text-white justify-center items-center">
        <div className="font-semibold py-2 px-12 text-white text-center dark:text-white"> 24th and 25th December 2026</div> {/*End of news date block*/} 
         <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]">A quiet Christmas, with an additional responsibility - feeding Elena's cat, Gawain....</div> {/*End of news header block*/}
           <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]">  Elena and Willow were going to spend a few days with Willow's family in a rented house in Matlock, Derbyshire for Christmas this year, so Bernard, Jill and Harry were enjoying a quiet Christmas back home with one additional responsibility - feeding and checking on Elena and Willow's cat Gawain.
            <br />
                <br />
                On Christmas day morning and Boxing day morning, we went over to Elena's to make sure Gawain was fine.
                We took him some chicken for his Christmas dinner, which he really enjoyed. 
                 <br />
                <br />                
                So, all went well over Christmas and we all had a relaxing time.

            <div className="flex flex-col bg-[#CAA906] border-solid border-2 border-black pb-2 pt-2 mr-[0%] ml-[0%] mt-5 mb-4  justify-center text-center">
                <div className="m-4 p-2 md:p-4 font-semibold  border-solid border-black border-2 bg-[#2E1060]">Click on the image below to open the album of our 2026 Christmas.
                  <br /> <br />
                  The individual comments on the photos will take you through the full story of our experience.
                </div>
                <br />
                <br />
                <Link
                  href="https://photos.app.goo.gl/DWo76u1iQdDrh2iD7"
                  target="_blank"
                >
                  <Image
                    src={LennieCollapsedTitled}
                    className="block ml-auto mr-auto h-auto w-[90%] md:w-[70%] lg:w-[60%] border-solid border-black border-2 mt-1 mb-11 rounded-[70%]"
                    alt="Photo of Lennie collapsed in a heap after his Christmas dinner."
                  />
                </Link>
                </div>
         </div>      
      </div>  
      </div>   



</div>



      </div>      
      </div>  
</div>
     </div>
  );
}