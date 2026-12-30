<script lang="ts">
    import StackBox from "#lib/assets/icons/StackBox.svg";
    import TransitionIsland from "#lib/assets/backgrounds/transition-island.svg"
</script>


<section id="about-setion" class="hero-apresentation min-h-screen relative  flex-col flex items-center justify-center w-full">
        <img src={TransitionIsland} class=" relative z-35 w-full " alt="From project showcase space to the stone island">
        <div class="flex flex-col items-center justify-center  bg-dark-second ">
        <p class="text-light/40 relative text-center  mt-30">WELCOME TO MY LAND ON WEB</p>
        <p class="text-light/40 relative text-center ">JAVA - NEXTJS - TYPESCRIPT - SVELTE - REACT - ANGULAR - FIGMA - TAILWINDCSS</p>
        <h1 class="hero_text text-hero/none text-light/4 font-climate ">RODY</h1>
        <article id="whoami" class="lg:max-w-3/4  mt-20 lg:mt-10 lg:min-h-screen relative  lg:px-gutter lg:py-4 p-4 flex flex-col">'
            <div class="bg-dark/30 border-1 border-dark text-center text-light font-black -mt-6 ">
                whoami.bash
            </div>
            <section class=" bg-black w-fit text-light flex lg:text-left min-h-220  p-8 text-center flex-wrap items-center justify-center">
                <div class="lg:max-w-1/2 flex flex-col font-mono gap-5 p-2">
                    <p class="lg:text-xl">Rodolfo Rocha Falcao - Software engenierr</p>
                    <h1 class="lg:text-4xl  text-3xl">LET’S BRING YOUR IDEA TO LIFE_</h1>
                    <p class="lg:text-xl">
                        I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design.
                        I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products.
                        Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.
                    </p>
                </div>
                <div class="lg:max-w-1/2 flex flex-col items-center justify-center gap-5 p-5">
                    <img src={StackBox} alt="Eu utilizo nextjs, typescript, java, javascript, angular js (estudando) e svelte para criar sistemas web!">
                </div>
            </section>
        </article>
        </div>
</section>