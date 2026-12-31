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

<footer id="footer" class="projects_section overflow-hidden bg-dark-second min-h-screen flex flex-col relative z-45 w-full items-center justify-center">
        <div class="flex w-full items-center lg:mb-30 justify-center bg-dark-second flex-col">
                {#each fields as field}
                    <details class="border-b-1 border-t-1 lg:flex hidden  relative z-40 w-full text-light border-light/10">
                        <summary class="lg:text-2xl text-lg p-4 font-black">{field.summary}</summary>
                        <p class="p-4 text-lg font-mono">{@html field.details}</p>
                    </details>
                {/each}
            <h1 class="hero_text text-watermark/none text-light/4 font-climate ">RODY</h1>
                {#each fields as field}
                    <details class="border-b-1 border-t-1 lg:hidden flex  relative z-40 w-full text-light border-light/10">
                        <summary class="lg:text-2xl text-lg p-4 font-black">{field.summary}</summary>
                        <p class="p-4 text-lg font-mono">{@html field.details}</p>
                    </details>
                {/each}
        </div>
</footer>