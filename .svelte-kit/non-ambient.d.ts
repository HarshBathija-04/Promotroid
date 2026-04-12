
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	type MatcherParam<M> = M extends (param : string) => param is (infer U extends string) ? U : string;

	export interface AppTypes {
		RouteId(): "/" | "/settings" | "/stats";
		RouteParams(): {
			
		};
		LayoutParams(): {
			"/": Record<string, never>;
			"/settings": Record<string, never>;
			"/stats": Record<string, never>
		};
		Pathname(): "/" | "/settings" | "/stats";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/app-icon.png" | "/audio/alert-long-break.mp3" | "/audio/alert-short-break.mp3" | "/audio/alert-work.mp3" | "/audio/tick.mp3" | "/fonts/MonaSansMonoVF.woff2" | "/fonts/MonaSansVF.woff2" | "/themes/andromeda.json" | "/themes/ayu.json" | "/themes/catppuccin-frappe.json" | "/themes/catppuccin-latte.json" | "/themes/catppuccin-macchiato.json" | "/themes/catppuccin-mocha.json" | "/themes/city-lights.json" | "/themes/cobalt2.json" | "/themes/crimson-white.json" | "/themes/darcula.json" | "/themes/dracula.json" | "/themes/dva.json" | "/themes/everforest.json" | "/themes/github-dark.json" | "/themes/github.json" | "/themes/graphite.json" | "/themes/gruvbox-light.json" | "/themes/gruvbox.json" | "/themes/horizon.json" | "/themes/kanagawa.json" | "/themes/material-palenight.json" | "/themes/monokai-pro.json" | "/themes/monokai.json" | "/themes/night-owl.json" | "/themes/nord.json" | "/themes/one-dark.json" | "/themes/panda.json" | "/themes/pomotroid-light.json" | "/themes/pomotroid.json" | "/themes/popping-and-locking.json" | "/themes/rose-pine-dawn.json" | "/themes/rose-pine-moon.json" | "/themes/rose-pine.json" | "/themes/solarized-dark.json" | "/themes/solarized-light.json" | "/themes/spandex.json" | "/themes/synthwave.json" | "/themes/tokyo-night.json" | string & {};
	}
}