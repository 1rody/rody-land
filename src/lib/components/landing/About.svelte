<script lang="ts">
    const menuItem = [
        {
            id: 1,
            name: "Social",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "Social",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "Social",
            href: "https://xyz",
        },
        {
            id: 1,
            name: "Social",
            href: "https://xyz",
        },
    ]
</script>

    <nav id="redirect-section" class="flex text-light p-8 bg-dark  items-center justify-between w-full p-3 opacity-0 lg:opacity-100">
        {#each menuItem as item }
            <a href={item.href}>{item.name}</a>
        {/each}
    </nav>
<section id="hero-setion" class="hero-apresentation bg-dark h-screen overflow-hidden flex-col flex items-center justify-center w-full">
    <div class="hero__text pt_br absolute z-50 items-center flex flex-col ">
        <h1 class="main_title text-2xl text-light">RODY</h1>
    </div>
</section>