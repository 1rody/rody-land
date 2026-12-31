<script>

    //sections
    import Hero from "#lib/components/landing/Hero.svelte";
    import Land from "#lib/components/landing/Land.svelte";
    import About from "#lib/components/landing/About.svelte";
    import Navigation from "#lib/components/layout/navigation/Navigation.svelte";
    import Contact from "#lib/components/landing/Contact.svelte";
    import Projects from "#lib/components/landing/Projects.svelte";
    import Footer from "#lib/components/layout/navigation/Footer.svelte";


</script>

<Navigation/>
<main class="relative">
    <Hero/>
    <Projects/>
    <Land/>
    <About/>
    <Contact/>
</main>
<Footer/>