import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContactForm } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Send,
  Plus
  
  } from "lucide-react";



const contactFormSchema = z.object({

  name: z.string()
    .min(1,"Name is required"),

  phone: z.string()
    .min(1,"Phone required"),

  message: z.string()
    .optional(),

});



type ContactFormValues =
z.infer<typeof contactFormSchema>;



export default function ContactSection(){

const { toast } =
useToast();

const submitForm =
useSubmitContactForm();



const form =
useForm<ContactFormValues>({

resolver:
zodResolver(
contactFormSchema
),

defaultValues:{

name:"",
phone:"",
message:"",

}

});



const onSubmit = (
values:
ContactFormValues
)=>{

submitForm.mutate(

{ data: values },

{

onSuccess:()=>{

toast({

title:
"Message Sent",

description:
"We'll contact you shortly."

});

form.reset();

},


onError:()=>{

toast({

title:
"Error",

description:
"Please try again.",

variant:
"destructive"

})

}

}

)

}

const faqs = [

  {
  question:
  "Who is the best dentist in Hyderabad?",
  
  answer:
  "Smile Miles DENTAL CARE provides advanced painless dental treatments."
  
  },
  
  {
  question:
  "How much does root canal treatment cost?",
  
  answer:
  "Cost depends on tooth condition and complexity."
  
  },
  
  {
  question:
  "Is dental treatment painful?",
  
  answer:
  "Modern treatments are mostly painless."
  
  },
  
  {
  question:
  "How often should I visit dentist?",
  
  answer:
  "Every 6 months."
  
  },
  
  {
  question:
  "Do you provide emergency treatment?",
  
  answer:
  "Yes, emergency care available."
  
  },
  
  {
  question:
  "Do you offer cosmetic dentistry?",
  
  answer:
  "Yes, whitening and smile design available."
  
  },
  
  {
  question:
  "Is teeth whitening safe?",
  
  answer:
  "Yes under dentist supervision."
  
  },
  
  ];

return(

<section
id="contact"
className="
py-24
bg-secondary/30
"
>


<div className="
container
mx-auto
px-4
">



{/* HEADER */}

<motion.div

initial={{
opacity:0,
y:20
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="
text-center
mb-16
"

>

<h2 className="
text-4xl
font-bold
mb-4
">

Book Your Appointment

</h2>



<p className="
text-muted-foreground
">

Reach out to us
for any queries
or schedule
your visit.

</p>

</motion.div>






{/* TOP */}

<div className="
grid
lg:grid-cols-2
gap-10
mb-16
">





{/* FORM */}

<div className="
bg-background
border
rounded-2xl
p-8
shadow-sm
">


<h3 className="
text-2xl
font-bold
mb-8
">

Send Us A Message

</h3>



<Form {...form}>

<form

onSubmit={

form.handleSubmit(
onSubmit
)

}

className="
space-y-5
"

>


<FormField

control={
form.control
}

name="name"

render={({

field

})=>(

<FormItem>

<FormLabel>

Your Name

</FormLabel>


<FormControl>

<Input

placeholder="
Enter your name
"

{...field}

/>

</FormControl>


<FormMessage/>

</FormItem>

)}

/>




<FormField

control={
form.control
}

name="phone"

render={({

field

})=>(

<FormItem>

<FormLabel>

Phone Number

</FormLabel>


<FormControl>

<Input

placeholder="
Phone"

{...field}

/>

</FormControl>


<FormMessage/>

</FormItem>

)}

/>





<FormField

control={
form.control
}

name="message"

render={({

field

})=>(

<FormItem>

<FormLabel>

Message

</FormLabel>


<FormControl>

<Textarea

rows={5}

placeholder="
Tell us about your concern..."

{...field}

/>

</FormControl>

</FormItem>

)}

/>





<Button

type="submit"

className="
w-full
h-14
"

>

{

submitForm.isPending

?

"Sending..."

:

<>

Send Message

<Send
className="
ml-2
w-5
h-5
"
/>

</>

}

</Button>


</form>

</Form>




<div className="
mt-8
space-y-2
text-sm
text-muted-foreground
">


</div>



</div>







{/* MAP */}

<div className="
rounded-2xl
overflow-hidden
border
h-[500px]
">

<iframe

src="
https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3040805362807!2d78.46231361483089!3d17.4451541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90bcbdbccf6f%3A0xae663f50614d01e4!2sSmile%20Miles%20Dental%20Care!5e0!3m2!1sen!2sin!4v1780053366320!5m2!1sen!2sin
"

className="
w-full
h-full
"

style={{
border:0
}}

allowFullScreen

loading="lazy"

title="
Clinic Map
"

/>

</div>
</div>
{/* FAQ */}
<div className="mt-20">

<h2 className="
text-4xl
font-bold
text-center
text-red-600
mb-12
">

Frequently Asked Questions

</h2>



<div className="
max-w-5xl
mx-auto
space-y-4
">

{

faqs.map((faq,index)=>(

<details

key={index}

className="
bg-white
rounded-2xl
border
shadow-sm
overflow-hidden
group
"

>

<summary

className="
flex
justify-between
items-center
p-6
cursor-pointer
font-semibold
text-lg
list-none
"

>

{faq.question}



<div className="
w-10
h-10
rounded-full
bg-gray-100

flex
items-center
justify-center

group-open:rotate-45

transition
duration-300
">

<Plus
className="
w-5
h-5
"
/>

</div>


</summary>




<div className="
px-6
pb-6
text-muted-foreground
leading-8
">

{faq.answer}

</div>



</details>

))

}


</div>

</div>
</div>

</section>

)

}

