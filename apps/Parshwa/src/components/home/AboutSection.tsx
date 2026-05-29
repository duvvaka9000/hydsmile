import { motion } from "framer-motion";

import {
Star,
Award,
Users

} from "lucide-react";



const stats = [

{

icon:Star,

value:"4.7",

label:
"Google Rating"

},

{

icon:Award,

value:"22+",

label:
"Years Experience"

},

{

icon:Users,

value:"50K+",

label:
"Happy Patients"

}

];





export default function AboutSection(){

return(

<section
id="about"
className="
py-24
bg-secondary/30
"
>


<div className="
container
mx-auto
px-4
md:px-6
">



<div className="
grid
lg:grid-cols-2
gap-16
items-center
">





{/* LEFT */}

<motion.div

initial={{
opacity:0,
x:-30
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

viewport={{
once:true
}}

>


<p className="
text-3xl
font-bold
uppercase
tracking-wide
mb-4
">

Meet Our Doctors

</p>




<h2 className="
text-4xl
font-bold
leading-tight
mb-6
">

Dr. Srikanth Guduguntla



<p className="
text-xl
font-medium
mb-8
">

BDS, MDS (Dental Surgeon)

</p>

</h2>



<p className="
text-muted-foreground
leading-9
text-lg
mb-8
">

Welcome to 
<span className="
font-semibold
">
 

Smile Miles Dental Care
</span>

.

We believe every patient deserves personalized treatment, comfortable care and advanced dentistry.
Our mission is helping patients achieve healthier and brighter smiles through modern dental solutions.

</p>




<p className="
text-muted-foreground
leading-9
text-lg
">

We focus on root canals,
cosmetic dentistry,
implants,
smile correction
and emergency care.

</p>



</motion.div>









{/* RIGHT */}

<motion.div

initial={{
opacity:0,
x:30
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:0.6
}}

viewport={{
once:true
}}

>


<div className="
rounded-3xl
overflow-hidden
shadow-xl
">

<img

src="/gallery/doctor.png"

alt="Doctor"

className="
w-full
object-cover
"

/>


</div>



</motion.div>



</div>








{/* STATS */}

<div className="
mt-16

bg-white

rounded-2xl

border

shadow-sm

grid

grid-cols-3

divide-x
">


{

stats.map((item)=>(


<div

key={item.label}

className="
flex
justify-center
items-center
gap-3

py-3
px-6
"
>


<item.icon

className="
w-5
h-5

text-primary
"
/>



<div>


<div className="
text-xl
font-bold
">

{item.value}

</div>



<div className="
text-xs
text-muted-foreground
">

{item.label}

</div>


</div>


</div>

))

}


</div>





</div>

</section>

)

}