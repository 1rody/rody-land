<script lang="ts">
    import bgCanvas from "#lib/assets/backgrounds/background_canvas.svg";
</script>

<section id="hero-section" class="hero-apresentation bg-light lg:h-fit h-screen overflow-hidden flex-col flex items-center justify-center w-full">
    <div class="hero__text pt_br absolute text-dark z-50 items-center flex flex-col ">
        <h1 class="main_title text-2xl">WELCOME TO A CALMER WEB</h1>
        <p class="sub_text lg:max-w-2xl text-center">Loremy ypsun salut nomet drosdon Loremy ypsun salut nomet drosdon Loremy ypsun salut nomet drosdon Loremy ypsun salut nomet drosdon </p>
    </div>
    <div class="bg_canvas -bottom-5 lg:relative absolute w-full lg:mt-80">
        <img class="background_hero w-full object-cover" src={bgCanvas} alt="bacgkround_pines. pines and mountains">
        <img class="background_hero absolute lg:opacity-45  opacity-0 md:opacity-0 lg:-mt-[10%] w-full object-cover" src={bgCanvas} alt="bacgkround_pines. pines and mountains">

    </div>
</section>