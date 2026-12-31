<script lang="ts">
    import { page } from '$app/state';
    import {Menu} from "@lucide/svelte";

    import hoverSound from '#lib/assets/sounds/hover.mp3';
    import swooshSound from '#lib/assets/sounds/swoosh.mp3';

    //comportamneto navigation
    function isThisPage(href: string) {
        const path = page.url.pathname;
        return path === href || path.startsWith(href + '/');
    }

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
            href: "/whoami",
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
    {#each menuItem as item (item.id)}
        {@const active = isThisPage(item.href)}
        <a
            href={item.href}
            onmouseenter={playHover}
            onclick={toggleMenu}
            aria-current={active ? 'page' : undefined}
            class="duration-200 {active ? 'font-bold underline' : 'opacity-60 hover:opacity-100'}"
        >
            {item.name}
        </a>
    {/each}  
</aside>
<header id="navigation-primary-pc" class="absolute  hidden lg:flex flex w-full items-center  justify-center  z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-light w-full font-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-md justify-center flex-nowrap " href="/">RODY.LAND</a>
        {#each menuItem as item (item.id)}
            {@const active = isThisPage(item.href)}
            <a
                href={item.href}
                aria-current={active ? 'page' : undefined}
                class={active ? 'font-bold underline' : 'opacity-60 hover:opacity-100'}
            >
                {item.name}
            </a>
        {/each}
        <div class="flex px-4 gap-4">
            <p>[/]</p>
            <p>FRONT-END AND UI/UX DESIGNER</p>
        </div>
    </nav>
</header>
