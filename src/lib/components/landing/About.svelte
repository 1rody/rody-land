<script lang="ts">
    import StackBox from "#lib/assets/icons/StackBox.svg";
    const about= [
        {
            lang: "pt-br",
            title: "LET’S BRING YOUR IDEA TO LIFE_",
            article: "I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design. I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products. Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.",
        },
        {
            lang: "en-us",
            title: "LET’S BRING YOUR IDEA TO LIFE_",
            article: "I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design. I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products. Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.",
        },
        {
            lang: "es",
            title: "LET’S BRING YOUR IDEA TO LIFE_",
            article: "I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design. I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products. Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.",
        },
        {
            lang: "cn",
            title: "LET’S BRING YOUR IDEA TO LIFE_",
            article: "I'm Rodolfo, also known as Rody / 1rody. Software Engineering student at UCSal, focused on front-end development and UI/UX design. I care about building simple, fast pages that work well on any screen and communicate clearly. My main stack is Next.js and React, but I also enjoy using Svelte when the project benefits from it. I spend most of my time refining interfaces, improving performance, and turning ideas into clean, usable products. Currently working on personal projects and experiments. From landing pages to small apps. You can check my resume or jump straight to the projects section below.",
        },
    ]
</script>

<section id="about-setion" class="hero-apresentation min-h-screen mt-40  sticky top-[2px] relative bg-dark-second  flex-col flex items-center justify-center w-full">
    <div class="hero__text pt_br absolute z-30 min-h-screen bg-dark-second  items-center flex flex-col ">
        <h1 class="hero_text text-hero text-2xl text-light font-climate border-r-1 border-l-1 h-fit lg:min-h-screen border-light/20 p-2 ">RODY</h1>
        <article id="whoami" class="w-full lg:absolute lg:mt-100  p-4  flex flex-col h-200">'
            <div class="bg-dark-second border-1 border-dark text-center text-light font-black -mt-6 ">
                whoami
            </div>
            <section class=" bg-black text-light flex flex-wrap items-center justify-center  w-full lg:min-h-screen">
                <div class="lg:max-w-1/2 flex flex-col font-mono gap-5 p-5">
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