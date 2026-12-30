(function(){
 const phone="256757603364";
 const link=document.createElement("a");
 link.className="pan-civil-wa";
 link.href="https://wa.me/"+phone+"?text="+encodeURIComponent("Hello PAN-CIVIL LANDSCAPERS, I would like to enquire about your services.");
 link.target="_blank";link.rel="noopener";link.setAttribute("aria-label","Chat with PAN-CIVIL LANDSCAPERS on WhatsApp");
 link.innerHTML='<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Chat on WhatsApp</span>';
 document.body.appendChild(link);
 document.querySelectorAll("[data-pan-civil-whatsapp-form]").forEach(function(form){
  form.addEventListener("submit",function(event){
   event.preventDefault();
   if(!form.reportValidity()) return;
   const data=new FormData(form);
   const lines=[
    "Hello PAN-CIVIL LANDSCAPERS, I would like to make an enquiry.",
    "Enquiry type: "+(data.get("enquiryType")||"General enquiry"),
    "Name: "+(data.get("name")||""),
    "Phone: "+(data.get("phone")||""),
    "Location: "+(data.get("location")||""),
    "Service / organisation: "+(data.get("service")||""),
    "Details: "+(data.get("details")||"")
   ];
   window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
  });
 });
})();