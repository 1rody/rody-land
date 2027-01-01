<script lang="ts">
    import StackBox from "#lib/assets/icons/StackBox.svg";
    import TransitionIsland from "#lib/assets/backgrounds/transition-island.svg"
</script>


<section id="about-setion" class="hero-apresentation min-h-screen  flex-col flex items-center justify-center w-full">
        <article id="whoami" class="lg:max-w-4/4  mt-20 lg:mt-10 lg:min-h-screen relative  lg:px-gutter lg:py-4 p-4 flex flex-col">'
            <div class="bg-dark-second border-1 border-light/20 text-center text-light font-black -mt-6 ">
                whoami.bash
            </div>
            <section class=" bg-black border-1 border-light/20  w-fit text-light flex lg:text-left min-h-220  p-4 text-center flex-wrap lg:items-center lg:justify-center">
                <div class="lg:max-w-1/2 flex flex-col font-mono gap-5 p-2">
                    <p class="lg:text-md">Rodolfo Rocha Falcao - Software engenierr</p>
                    <h1 class="lg:text-3xl  text-2xl">LET’S BRING YOUR IDEA TO LIFE_</h1>
                    <p class=" text-md">
                        I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design.
                        I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products.
                        Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.
                    </p>
                    <a class="border-1 w-fit" href="/whoami">Check more informations about me! clicking here</a>
                </div>
                <div class="lg:max-w-1/2 flex flex-col items-center justify-center gap-5 p-5">
                    <img src={StackBox} alt="Eu utilizo nextjs, typescript, java, javascript, angular js (estudando) e svelte para criar sistemas web!">
                </div>
            </section>
        </article>
</section>