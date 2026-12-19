import Image from 'next/image'
import Link from 'next/link'
import "./December2026.css";
import SnowmanShakerDisplay from './snowmanshakerdisplay';
import AdventCalendar from '/public/imagesresized/AdventCalendar.jpg';
import CatAdvent from '/public/imagesresized/CatAdvent.jpg';
import ChristmasTree2026 from '/public/imagesresized/ChristmasTree2026.jpg';
import VolunteerChristmasDInner from '/public/imagesresized/VolunteerChristmasDInner.jpg';
import HydeHall2026Titled from '/public/imagesresized/HydeHall2026Titled.jpg';



export default function December2026() {
  return (  <div>
 <div className="illuminatingBorder"> {/*December block background*/}
 
   <div>
      <div className="goldDustStage">
  <div className="dustLayer dustLayer--back"></div>
  <div className="dustLayer dustLayer--front"></div>
  <div className="content">  </div>
   <div className="text-white text-center font-semibold text-2xl p-4 bg-[#2E1060] border-solid border-4 border-[#CAA906] m-2">December 2026 </div> 
        <div className="block relative mt-[70%] mb-[135%] md:mt-[50%] md:scale-[65%]  lg:mb-[60%] lg:scale-80 text-center 
        text-[1.75em] font-bold width-full height-full ">
            <SnowmanShakerDisplay /></div>   
</div>  
      
              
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
      </div>  


       <div className="mb-20"> 
      <div className="flex flex-col max-w-full leading-1.5 sm:p-2 md:p-2 lg:p-2 m-4 border-gray-800 border-solid border-2 bg-[#CAA906]">
         <div className="text-md md:text-lg max-w-full font-semibold text-white text-center dark:text-white justify-center items-center">
        <div className="font-semibold py-2 px-12 text-white text-center dark:text-white"> 12th - 16th December 2026</div> {/*End of news date block*/} 
         <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]">Annual pre-Christmas trip down South including visit to see the Bayeux Tapestry at the British Museum</div> {/*End of news header block*/}
        <div className="font-semibold text-white border-solid border-black border-2 mr-1 ml-1 mb-2 mt-2 px-4 py-4 bg-[#2E1060]"> 
         Yes, it is that time of year again, that of the annual pre-Christmas trip down South. This year we were doing things slightly differently as we stopped with Bernard's dad, then we could take him out for some trips. We had also managed to obtain some of the much prized tickets to see the visiting Bayeux tapestry at the British Museum. OK, it had taken being British Museum members and queuing online for 9 hours, but that is another story....
           <br />
         <br />

           <Link
                  href="https://photos.app.goo.gl/Q9AAGmkVX2RDt24VA"
                  target="_blank"
                >
                  <Image
                    src={HydeHall2026Titled}
                    className="block ml-auto mr-auto h-auto w-[90%] md:w-[70%] lg:w-[60%] border-solid border-[#E6871A] border-2 mt-1 mb-11 rounded-[70%]"
                    alt="Christmas Lunch at RHS Hyde Hall in Essex"
                  />
                </Link>
          </div>{" "}
  </div>
      </div>
      </div>
   
                  
      
             
      

</div>
     </div>
  );
}