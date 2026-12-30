<script>
  import { enhance } from "$app/forms";
  import { page } from "$app/state";

  let sending = $state(false);
</script>

<section id="projects" class="projects_section bg-dark-second min-h-screen flex flex-col relative z-45 w-full items-center justify-center">
        <h2 class="text-light mb-4 text-center lg:text-5xl font-climate ">LETS TALK</h2>
        <div class="flex w-3/4 items-center lg:mb-30 justify-center bg-dark-second flex-col">
            <div class="flex w-full items-center justify-center flex-col gap-3">
                <form action="" class="flex lg:w-5/6 flex-col gap-3">
                    <fieldset class="w-full flex">
                        <input  class="border-1  border-light/10 px-3 py-3 w-full text-light" placeholder="Nome" type="text" name="name" id="name">
                    </fieldset>
                    <fieldset>
                        <input class="border-1 border-light/10 text-light px-3 py-3 w-full " placeholder="Email" type="email" name="email" id="email">
                    </fieldset>
                    <fieldset>
                        <textarea class="border-1 border-light/10 px-3 py-3 text-light w-full h-70 " placeholder="Talk with ne about your ideas and more" name="content" id="content"></textarea>
                    </fieldset>
                    <button class="bg-light px-4 border-light py-4 w-full active:scale-90 hover:text-light duration-200 hover:bg-dark border-1 text-dark">ENVIAR</button>
                </form>
            </div>
            <div class="flex flex-col lg:w-5/6  mt-10">
                <details class="border-b-1 border-t-1 text-light border-light/10">
                    <summary class="text-2xl p-4 font-black">WHAT ARE UI AND UX?</summary>
                    <p class="p-4 text-lg">
                        UI (User Interface) is what users see and interact with: the layout, visual elements, typography, colors, and interactive components. It focuses on how an interface looks and how its elements are presented.

                        UX (User Experience) is how users experience and navigate an interface: its usability, accessibility, structure, and how easily they can accomplish their goals.

                        Although closely related, they are not the same. A website can look visually appealing and still be difficult or frustrating to use.

                        Good UX also depends on context and intent. An interface designed for specialists has different requirements and priorities than one intended for a general audience.

                        Read more in my paper.
                    </p>
                </details>

                <details class="border-b-1 border-t-1 text-light border-light/10">
                    <summary class="text-2xl p-4 font-black">PROJECT SCOPE & DEVELOPMENT PROCESS</summary>
                    <p class="p-4 text-lg">
                        I work on branding, UI/UX design, Figma wireframes and prototypes, and front-end development using technologies such as Next.js, Svelte, JavaScript, and TypeScript.

                        My development process is structured around three main stages:

                        <br><br>

                        <strong>01. Discovery & Project Scope</strong><br>
                        We define the project's objectives, requirements, target audience, and overall direction. You can also share references, inspirations, and examples to help establish the visual and functional expectations.

                        <br><br>

                        <strong>02. Wireframing & Exploration</strong><br>
                        I explore different layouts, structures, and visual approaches, creating multiple wireframe concepts. From these explorations, I select and present the five strongest directions for your review.

                        <br><br>

                        <strong>03. UI Design & Prototyping</strong><br>
                        Based on the selected direction, I develop the Figma prototype, refining the interface and interactions. This stage follows your existing brand guidelines and design system or includes creating a new visual identity and design system when needed.
                    </p>
                </details>

                <details class="border-b-1 border-t-1 text-light border-light/10">
                    <summary class="text-2xl p-4 font-black">PRICING & SERVICES</summary>
                    <p class="p-4 text-lg">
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
                    </p>
                </details>
            </div>
                    <h1 class="hero_text text-hero/none text-light/4 font-climate lg:mt-40 ">RODY</h1>
        </div>
</section>