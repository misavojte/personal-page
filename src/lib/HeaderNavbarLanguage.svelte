<script lang="ts">
	import cs from '../i18n/cs';
	import HeaderNavbarLanguageVector from './HeaderNavbarLanguageVector.svelte';
	import Hero from './Hero.svelte';

	import { locale } from '../i18n/i18n-svelte';

	$: currentLocale = $locale ?? 'en';
	let isHidden = true;

	const handleDropdown = () => {
		if (isHidden) {
			isHidden = false;
		} else {
			isHidden = true;
		}
	};

	const localeDictionary = {
		cs: 'Čeština',
		en: 'English'
	};
</script>

<div class="flex items-center md:order-2 space-x-1 md:space-x-0 rtl:space-x-reverse relative">
	<button
		type="button"
		on:click={handleDropdown}
		data-dropdown-toggle="language-dropdown-menu"
		class="inline-flex items-center font-medium justify-center px-4 py-2 text-sm text-gray-900 rounded-lg cursor-pointer dark:text-gray-200 hover:bg-orange-400 hover:bg-opacity-15 dark:hover:text-gray-200"
	>
		<HeaderNavbarLanguageVector locale={currentLocale} size="5" />
		{localeDictionary[currentLocale]}
	</button>
	<!-- Dropdown -->
	<div
		class="z-50 my-4 text-base absolute top-full list-none bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700"
		class:hidden={isHidden}
		id="language-dropdown-menu"
	>
		<ul class="py-2 font-medium" role="none">
			<li>
				<a
					href="/"
					class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
					role="menuitem"
				>
					<div class="inline-flex items-center">
						<HeaderNavbarLanguageVector locale="en" />
						{localeDictionary.en}
					</div>
				</a>
			</li>
			<li>
				<a
					href="/cs"
					class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
					role="menuitem"
				>
					<div class="inline-flex items-center">
						<HeaderNavbarLanguageVector locale="cs" />
						{localeDictionary.cs}
					</div>
				</a>
			</li>
		</ul>
	</div>
</div>
