<script>
  import { enhance } from "$app/forms";
  import { page } from "$app/state";

  const fields = [
    {
        summary:"WHAT ARE UI AND UX?",
        details: "UI (User Interface) is what users see and interact with: the layout, visual elements, typography, colors, and interactive components. It focuses on how an interface looks and how its elements are presented. UX (User Experience) is how users experience and navigate an interface: its usability, accessibility, structure, and how easily they can accomplish their goals. Although closely related, they are not the same. A website can look visually appealing and still be difficult or frustrating to use. Good UX also depends on context and intent. An interface designed for specialists has different requirements and priorities than one intended for a general audience. Read more in my paper."
    },
    {
        summary:"PROJECT SCOPE & DEVELOPMENT PROCESS",
        details: "I work on branding, UI/UX design, Figma wireframes and prototypes, and front-end development using technologies such as Next.js, Svelte, JavaScript, and TypeScript. My development process is structured around three main stages: 01. Discovery & Project Scope We define the project's objectives, requirements, target audience, and overall direction. You can also share references, inspirations, and examples to help establish the visual and functional expectations. 02. Wireframing & Exploration I explore different layouts, structures, and visual approaches, creating multiple wireframe concepts. From these explorations, I select and present the five strongest directions for your review. 03. UI Design & Prototyping Based on the selected direction, I develop the Figma prototype, refining the interface and interactions. This stage follows your existing brand guidelines and design system or includes creating a new visual identity and design system when needed."
    },
    {
        summary: "PRICING & SERVICES",
        details: `
            <strong>UI/UX Design</strong><br>
            Interface design following existing brand guidelines, including Figma wireframes and prototyping.<br>
            USD 20 / BRL 80
            <br><br>
            <strong>UX Improvements</strong><br>
            Usability improvements, UX corrections, and experience refinements.<br>
            USD 10 / BRL 30 (per page)
            <br><br>
            <strong>UI Development</strong><br>
            Interface implementation, visual refinements, and additional UI components.<br>
            USD 10 / BRL 30 (per page)
            <br><br>
            <strong>UI/UX Design + Branding</strong><br>
            Complete UI/UX services, including brand identity, logo design, and design system creation.<br>
            USD 60 / BRL 100
            <br><br>
            <strong>Front-end Development</strong><br>
            Front-end implementation only. UI/UX design and prototyping are not included.<br>
            USD 10 / BRL 20 (per page)
            <br><br>
            <strong>Landing Page — Public Repository</strong><br>
            Complete landing page project, including UI/UX design and front-end development. Source code delivered through a public repository.<br>
            USD 80 / BRL 150
            <br><br>
            <strong>Landing Page — Private Repository</strong><br>
            Complete landing page project, including UI/UX design and front-end development. Source code delivered through a private, exclusive repository.<br>
            USD 120 / BRL 180
            <br><br>
            <strong>Software Engineering — Complete Front-end Project</strong><br>
            Complete project development, from initial UI/UX planning and design to front-end implementation. Back-end development is not included. Repository visibility (public or private) is entirely up to you.<br>
            USD 180 / BRL 500
        `
    }
  ]

  let sending = $state(false);
</script>

<section id="projects" class="projects_section bg-dark-second min-h-screen flex flex-col relative z-45 w-full items-center justify-center">
        <h2 class="text-light mb-4 text-3xl mt-20 lg:mt-10 text-center lg:text-5xl font-climate ">LETS TALK</h2>
        <div class="flex w-full lg:w-3/4 items-center lg:mb-30 justify-center bg-dark-second flex-col">
            <div class="flex w-full items-center justify-center flex-col gap-3">
                <form class="flex w-full  p-5 lg:w-5/6 md:w-full flex-col gap-3" method="POST" use:enhance={() => {
                        sending = true;    
                        return async ({ update }) => {  
                            await update({ noScroll: true });      
                            sending = false;  };  
                        }
                    }>
                    <fieldset class="w-full flex">
                        <input  class="border-1  border-light/10 px-3 py-3 w-full text-light" placeholder="Nome" type="text" name="name" id="name">
                    </fieldset>
                    <fieldset>
                        <input class="border-1 border-light/10 text-light px-3 py-3 w-full " placeholder="Email" type="email" name="email" id="email">
                    </fieldset>
                    <fieldset>
                        <textarea class="border-1 border-light/10 px-3 py-3 text-light w-full h-70 " placeholder="Talk with ne about your ideas and more" name="content" id="content"></textarea>
                    </fieldset>
                    <button disabled={sending} class="bg-light px-4 border-light py-4 w-full active:scale-90 hover:text-light duration-200 hover:bg-dark border-1 text-dark">{sending ? "Enviando..." : "Enviar"}</button>
                    {#if page.form?.ok}<p class="text-green-600">Enviado!</p>{/if}
                    {#if page.form?.error}<p class="text-red-600">{page.form.error}</p>{/if}
                </form>
            </div>
            <div class="flex flex-col lg:w-5/6 md:w-full p-5  mt-10">
                {#each fields as field}
                    <details class="border-b-1 border-t-1  text-light border-light/10">
                        <summary class="lg:text-2xl text-lg p-4 font-black">{field.summary}</summary>
                        <p class="p-4 text-lg font-mono">{@html field.details}</p>
                    </details>
                {/each}
            </div>
            <h1 class="hero_text text-watermark/none text-light/4 font-climate lg:mt-40 ">RODY</h1>
        </div>
</section>