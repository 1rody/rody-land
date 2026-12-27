<script>
    import RodyBrand from "#lib/assets/icons/rodyBrand.svg";

        const menuItem = [
        {
            id: 1,
            name: "whoami",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "projects",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "linkedin",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "resume",
            href: "https://xyz",
        },
    ]
</script>

<header id="navigation-primary-pc" class="fixed  flex w-full items-center  justify-center  bottom-1 z-50 px-2 py-5 ">
    <nav id="navbar" class="flex text-dark border-1 bg-light gap-8 items-center  px-4 py-2 justify-between">
        <a class="flex items-center text-2xl justify-center flex-nowrap font-black" href="/">R\</a>
        {#each menuItem as item }
            <a class=" hover:bg-light hover:text-dark duration-200 hover:scale-110" href={item.href}>{item.name}</a>
        {/each}
    </nav>
</header>