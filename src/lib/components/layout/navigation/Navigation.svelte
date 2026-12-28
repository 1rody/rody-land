<script>
    import RodyBrand from "#lib/assets/icons/rodyBrand.svg";


    //comportamneto navigation
        
        let opened = $state(false);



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
        <button class="menu_open hover:bg-light duration-200 hover:text-dark active:bg-light active:scale-105 active:text-dark">MENU</button>
    </nav>
</header>
<header id="navigation-primary-pc" class="absolute  hidden lg:flex flex w-full items-center  justify-center  z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-light w-full font-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-md justify-center flex-nowrap " href="/">RODY.LAND</a>
        <div class="flex gap-4">
            <p>[/]</p>
            <p>FRONT-END AND UI/UX DESIGNER</p>
        </div>
    </nav>
</header>
       <p class="text-light hidden lg:flex z-45 bottom-3 mix-blend-difference text-center items-cebter justify-center w-full fixed">HOVER TO SHOW MENU</p>
<footer id="navigation-primary-pc" class="fixed hidden lg:flex w-full items-center  justify-center hover:opacity-100 duration-200 -bottom-2 opacity-2 z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-dark border-1 bg-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-2xl justify-center flex-nowrap font-black" href="/">R\</a>
        {#each menuItem as item }
            <a class=" hover:bg-light hover:text-dark duration-200 hover:scale-110" href={item.href}>{item.name}</a>
        {/each}
    </nav>
</footer>