<script>
  import { enhance } from "$app/forms";
  import { page } from "$app/state";

  let sending = $state(false);
</script>

<section id="projects" class="projects_section overflow-hidden bg-dark-second min-h-screen flex flex-col relative z-45 w-full items-center justify-center">
        <div class="flex w-full lg:w-3/4 items-center lg:mb-30 justify-center bg-dark-second flex-col">
            <div class="flex w-full items-center justify-center flex-col gap-3">
                <form class="flex w-full  p-15 border-1 border-white/10 flex-col gap-3" method="POST" use:enhance={() => {
                        sending = true;    
                        return async ({ update }) => {  
                            await update({ noScroll: true });      
                            sending = false;  };  
                        }
                    }>
                    <h2 class="text-light mb-4 text-3xl mt-20 lg:mt-10 text-center lg:text-5xl font-climate ">LETS TALK</h2>
                    <fieldset class="w-full flex">
                        <input  class="border-1  border-light/10 px-3 py-3 w-full text-light" placeholder="Nome" type="text" name="name" id="name">
                    </fieldset>
                    <fieldset>
                        <input class="border-1 border-light/10 text-light px-3 py-3 w-full " placeholder="Email" type="email" name="email" id="email">
                    </fieldset>
                    <fieldset>
                        <textarea class="border-1 border-light/10 px-3 py-3 text-light w-full h-70 " placeholder="Talk with ne about your ideas and more" name="content" id="content"></textarea>
                    </fieldset>
                    <button disabled={sending} class="bg-light px-4 border-light py-4 w-full active:scale-90 hover:text-light duration-200 hover:bg-dark border-1 text-dark">{sending ? "Enviando..." : "Enviar"}</button>
                    {#if page.form?.ok}<p class="text-green-600">Enviado!</p>{/if}
                    {#if page.form?.error}<p class="text-red-600">{page.form.error}</p>{/if}
                </form>
            </div>
        </div>
</section>