<script>
    import RodyBrand from "#lib/assets/icons/rodyBrand.svg";
    import {Menu} from "@lucide/svelte";

    import hoverSound from '$lib/assets/sounds/hover.mp3';
    import swooshSound from '$lib/assets/sounds/swoosh.mp3';

    //comportamneto navigation

    let isOpen = $state(false);

    function toggleMenu() {
            isOpen = !isOpen;
    }

    const playHover = () => {
        const audio = new Audio(hoverSound); 
        audio.volume = 0.2;
        audio.play().catch(() => {});
    };
    const playSwoosh = () => {
        const audio = new Audio(swooshSound); 
        audio.volume = 0.1;
        audio.play().catch(() => {});
    };


        const menuItem = [
        {
            id: 1,
            name: "whoami",
            href: "https://xyz",
        },
        {
            id: 2,
            name: "projects",
            href: "/projectGallery",
        },
        {
            id: 3,
            name: "linkedin",
            href: "https://xyz",
        },
        {
            id: 4,
            name: "resume",
            href: "https://xyz",
        },
    ]
</script>
<header id="navigation-primary-pc" class="fixed mix-blend-difference  lg:hidden flex w-full items-center  justify-center  z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-light w-full font-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-md justify-center flex-nowrap font-black" href="/">R\</a>
        <button  onmouseenter={() => isOpen = true} class="menu_open hover:bg-light duration-200 hover:text-dark active:bg-light active:scale-105 active:text-dark">MENU</button>
    </nav>
</header>
<aside id="menubar"  onmouseleave={() => isOpen = false} class="z-50 p-10  bg-white right-0 fixed h-screen lg:w-80 md:w-80 w-full {isOpen ? 'translate-x-0 duration-500' : 'translate-x-300 duration-500'}">
    <div class="flex items-center gap-3 w-full justify-center ">
        <p class="text-3xl font-black">NAVIGATION </p>
        <div class="w-full items-center justify-center border-1 border-black border-dashed">
                
        </div>
        <button id="menubutton" onclick={toggleMenu} class="text-black lg:hidden md:hidden sm:hidden block font-bold py-2 px-4 active:scale-95 duration-200 hover:bg-black hover:text-white transition-colors duration-300">
            <Menu />
        </button>
    </div>
        <ol translate="no" class="flex flex-col gap-4 p-10 text-2xl">
            <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
                <a href="#about" onmouseenter={playHover} onclick={toggleMenu}>
                    ABOUT
                 </a>
            </li>
             <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
                <a href="#projects" onmouseenter={playHover} onclick={toggleMenu}>
                    PROJECTS
                </a>
            </li>
            <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
                <a href="https://lynko-project.vercel.app/lynko/rody" onmouseenter={playHover} onclick={playSwoosh}>
                    SOCIALS
                </a>
            </li>
            <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
                <a href="/papers" onmouseenter={playHover} onclick={playSwoosh}>
                    PAPERS
                </a>
            </li>
        </ol>
        <div class="flex items-center gap-3 w-full justify-center ">
            <p class="text-3xl font-black" onmouseenter={playHover} >
                GET IN CONTACT
            </p>
            <div class="w-full items-center justify-center border-1 border-black border-dashed"></div>
        </div>
        <ol  class="flex flex-col gap-4 p-10 text-2xl">
            <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
                 <a href="/socials" onmouseenter={playHover} onclick={playSwoosh}>
                    Discord
                </a>
            </li>
        <li class="hover:bg-gray-200 active:scale-95 w-fit flex duration-200">
            <a href="/socials" class={playHover} onclick={playSwoosh}>
                Linkedin
            </a>
        </li>
    </ol>
</aside>
<header id="navigation-primary-pc" class="absolute  hidden lg:flex flex w-full items-center  justify-center  z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-light w-full font-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-md justify-center flex-nowrap " href="/">RODY.LAND</a>
        <div class="flex px-4 gap-4">
            <p>[/]</p>
            <p>FRONT-END AND UI/UX DESIGNER</p>
            <button  onmouseenter={() => isOpen = true} aria-label="open menu" ><Menu class="text-white duration-200 transform {isOpen ? 'translate-x-0' : 'translate-x-full'} " /></button>
        </div>
    </nav>
</header>
<footer id="navigation-primary-pc" class="fixed hidden lg:flex w-full items-center  justify-center hover:opacity-100 duration-200 -bottom-2 opacity-2 z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-dark border-1 bg-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-2xl justify-center flex-nowrap font-black" href="/">R\</a>
        {#each menuItem as item }
            <a class=" hover:bg-light hover:text-dark duration-200 hover:scale-110" href={item.href}>{item.name}</a>
        {/each}
    </nav>
</footer>