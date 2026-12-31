<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
		//lenis
	    import { createLenis } from '#lib/lenis';
		import 'lenis/dist/lenis.css';
		import { onMount } from 'svelte';

	import type { LayoutProps } from './$types';
	import '../app.css';

    onMount(() => createLenis({ lerp: 0.1 }));
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
