import { BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
const scrollTo = (id: string) => {

  document
  .getElementById(id)
  ?.scrollIntoView({
  
  behavior:"smooth"
  
  });
  
  };

export default function HeroSection() {

  return (

    <section
      className="
      py-28
      bg-gradient-to-b
      from-white
      to-blue-50
      "
    >

      <div
        className="
        container
        mx-auto
        px-4
        text-center
        max-w-5xl
        "
      >


        {/* SMALL HEADING */}

        <p
          className="
          uppercase
          tracking-widest
          text-primary
          font-semibold
          mb-2
          "
        >

          Trusted Dental Care in Hyderabad

        </p>




        {/* MAIN HEADING */}

        <h1
          className="
          text-5xl
          md:text-7xl
          font-bold
          leading-tight
          mb-0
          "
        >

          Get Your Perfect Smile 
          
          with
<br />
          

          <span className="text-primary">Smile Miles</span>{" "}


          <span
            className="
            text-primary
            "
          >

            {" "}Dental Care

          </span>
          

        </h1>

        <h2 className= "text-3xl mb-8 "> <span > Smile  for  life  </span> </h2>




        {/* TAGLINE */}


        <p
className="
text-lg
text-muted-foreground
max-w-4xl
mx-auto
leading-9
mb-8

">



Affordable & Emergency Dental Care in Hyderabad

<br />

We provide complete dental care in Begumpet with experienced dentists, advanced sterilized equipment, and patient-focused treatments.

From routine teeth cleaning and root canal treatments to cosmetic dentistry, dental implants, and emergency care — all your dental needs under one roof.

</p>

{/* <div className="flex justify-start">

<div
className="
inline-flex
flex-col
items-center

px-6
py-3

rounded-full

bg-gray-50

border

shadow-sm

mb-8
"
>
<BadgeCheck

className="
w-10
h-10

text-yellow-500
"

/>
<p className="
font-semibold
text-primary
">

⭐Begumpet Top-Rated Dental Clinic

</p>



<p className="
w-full
text-base
text-red-500
font-semibold
text-center
">

5 Google Rating 

</p>


</div>
</div> */}

        {/* BUTTONS */}

        <div
          className="
          flex
          justify-center
          gap-4
          flex-wrap
          mb-8
        
          "
        >


<Button

size="lg"

className="
px-12
py-7

text-lg
font-bold

shadow-lg

hover:scale-105

transition-all

duration-300
"

onClick={() => scrollTo("contact")}

>

Book Appointment

</Button>



<Button

size="lg"

className="
px-12
py-7

text-lg
font-bold

shadow-lg 
text-black
bg-white-50 
hover:scale-105

transition-all

duration-300
"

onClick={() => scrollTo("services")}

>

Explore Our Services

</Button>
          

       



        </div>









        {/* STATS BAR */}

        <div
          className="
          grid
          grid-cols-3

          bg-white

          rounded-2xl

          border

          shadow-sm

          overflow-hidden

          max-w-3xl

          mx-auto

          py-2
px-2
          "
        >



          <div
            className="
            py-5
            "
          >

            <div
              className="
              text-3xl
              font-bold
              "
            >

            </div>


            <p>

            Painless Treatments

            </p>


          </div>


      
          <div
            className="
            py-5
            border-x
            "
          >

            <div
              className="
              text-3xl
              font-bold
              "
            >


            </div>


            <p>

            24/7  Emergency Care

            </p>


          </div>








          <div
            className="
            py-5
            "
          >

            <div
              className="
              text-3xl
              font-bold
              "
            >

              

            </div>


            <p>

            Modern Equipment

            </p>


          </div>
          



        </div>



      </div>

    </section>

  );

}