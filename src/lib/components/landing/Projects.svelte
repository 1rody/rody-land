<script lang="ts">

//projects showcase
    import bgo1 from "#lib/assets/backgrounds/projects/Unseen.png";
    import bgo2 from "#lib/assets/backgrounds/projects/arkhan.png";
    import bgo3 from "#lib/assets/backgrounds/projects/coffee.png";
    import bgo4 from "#lib/assets/backgrounds/projects/karasuBanner.png";

    import bgCanvas from "#lib/assets/backgrounds/background_canvas.svg"
    import RodyBrand from "#lib/assets/icons/RodyLogo-glow.svg";

    const projects = [
        { bg: bgo1, href: "/projects/01" },
        { bg: bgo2, href: "/projects/02" },
        { bg: bgo3, href: "/projects/03" },
        { bg: bgo4, href: "/projects/04" },
    ];

    const cards = Array.from({ length: 20 }, (_, i) => projects[i % projects.length]);
    let track: HTMLElement;
    let card: HTMLElement;
</script>


<section class="w-full items-center absolute z-10 justify-center flex overflow-hidden h-screen">
    <div class="pixel-sky opacity-50 overflow-hidden w-full">
        <div class="stars stars-2"></div>
        <div class="stars stars-3"></div>
        <div class="meteor m1"></div>
        <div class="meteor m2"></div>
    <div class="meteor m3"></div>
</div>
</section>
<section id="projects-section" class="hero-apresentation hero-fall relative bg-dark min-h-screen overflow-hidden flex-col flex items-center justify-center w-full">
            <section id="projects" class="ring-stage  z-20 absolute lg:-mt-200 -mt-180 scale-500 lg:scale-220 inset-x-0 h-[16vw] overflow-hidden">
                <div class="ring-3d hover:[animation-play-state:paused]" style="--total: {cards.length}">
                    {#each cards as project, i}
                        <a href={project.href} class="ring-card flex w-[12.5vw] h-[8.2vw]" style="--i: {i}">
                            <img class="size-full object-cover" src={project.bg} alt="">
                        </a>
                    {/each}
                </div>
            </section>
</section>