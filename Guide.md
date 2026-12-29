# PXL Parallax · 0.3.1

For Apple Silicon Macs on macOS 12 and later. Open **PXL Parallax.app**, drop a mono or stereo file and press **Play**. The app accepts up to five minutes and 128 MiB of decoded audio. It starts with the playback level at 50% and never opens a microphone. Use **Mono In** on the app's bottom bar to audition a stereo recording as a mono source. The AU and VST3 support mono to stereo and stereo to stereo.

## Play the artwork

Click the **gold star** at the top or the **Orbit** button next to the theme switch. Cycle through **Orbit** for the animated painting, **Nova** for stronger movement and brighter crests, and **Classic** for the original meters and trails. The setting is saved in the project and has no effect on audio. Orbit is the default. If Metal is unavailable the panel uses Classic.

On headphones, try a drum loop with a strong kick. Attacks launch separate left and right waves through the six painted arcs. The blue planet tightens as you raise Mono Maker. Room lights the lower rings and opens the fountains. In Binaural, move the source around the listener or open the pair and watch the rays move with it. When audio stops, the painting settles.

Start with **Mono In** and **Stereo**. Trace the left gold arc from the horizon towards the sun. As Spread opens, the red centre pulses with the Mid signal and the gold sun above it lights up with the Side signal. Hold the red centre to check the mono fold. Release it and follow the branches down to the painted console. Six frequency bands on each side drive the light trails. The two blue displays show recent left and right peaks.

Drag any continuous value in the landscape, or use its corresponding part of the drawing. Shift-drag for precision, scroll for small changes and double-click to reset. The central column of gold rings controls Room. Drag down for more reflections. The two painted banks at lower left adjust Room and Trim horizontally. Click or drag on the time display below the artwork to seek in the standalone app.

## Mono Maker

Turn on **Mono Maker** between Stereo and Binaural. Drag the **120 Hz** value to choose a frequency from 20 to 500 Hz. In Stereo you can also drag the blue planet under the red sun. Shift-drag for precision, Shift-scroll for single hertz and double-click to return to 120 Hz. Both modes share the setting. The switch starts off, including when you load older projects.

Try a stereo recording with **Mono In** off. Set Spread to zero, Width to 100% and Trim to 0 dB. Switch Mono Maker on and hold **Diff** to hear what changes. Raise the cutoff to pull more low end towards the centre. Hold the red sun to check the full mono mix.

Mono Maker reduces the left/right difference across the whole output, including the original recording, added width, room reflections and binaural placement. It preserves the sum at that point. The transition is gradual. With a 120 Hz cutoff the difference is down 3 dB at 120 Hz, 24 dB at 60 Hz and 48 dB at 30 Hz. The filter also rotates the phase of the difference signal, which can move the apparent image around the cutoff. Bass recorded in opposite polarity can get quieter when centred.

## Stereo

- Drag the left gold arc to adjust **Spread**. This creates a difference signal from the centre of your recording. The right arc changes **Original width**, which scales the existing stereo difference. Identical channels have no original width.
- Raise **Spread HP** on the inner left arc to keep bass out of the generated width. This is the existing **Bass cutoff** host parameter. It leaves the recording's original stereo width alone. **Attack** on the inner right arc protects sudden hits by reducing the amount sent to the short diffuser. **Focus** limits the tendency for sustained notes to lean to one side. Guard reports the reduction applied to generated width.
- Turn up **Room** to introduce PXL Restore's early reflections and late tail into the Spread path. Set Spread above zero to hear it. The original centre stays dry. With **Trim** at 0 dB the arithmetic L/R average matches the input to floating-point precision, after any transition from Binaural has finished.

## Binaural

Use headphones. Drag around the red centre to position a source. Up is front. Double-click the orbit to return to front. The right gold arc controls **Elevation** from −30° to +60°. The left controls **Separation**. At zero you hear the summed Mid signal. Raise Separation for two virtual sources, up to 120° apart. Click KEMAR or Source to toggle between a point and a 60° pair. **Room** adds a fixed stereo reflection bed to the moving direct sound. The room does not model a measured physical location.

The ears receive different arrival times, levels and spectra. That changes the mono sum. Localization varies by listener, especially behind and above. Parallax has no head tracking or speaker crosstalk cancellation.

## Compare

Hold **Dry**, **Mono** or **Diff** to hear the input, the folded output, or output minus input. Release to return. Monitor choices are temporary. Avoid holding a monitor while printing in real time. The meters show the processed signal before audition. Fold is a smoothed RMS difference between the input and output arithmetic mid signals, in dBFS. Peak is sample peak. Trim changes the mono level. There is no limiter. Leave headroom, especially with headphones and Diff selected.

The curved arrow resets processing. The app playback level is independent of plug-in Trim.

## Credits

Original artwork by Tomislav. The animated painting adapts the Orbit and Chromatic Core effects from his PXL VJ collection. Headphone filtering uses [Bill Gardner and Keith Martin's KEMAR measurements](https://sound.media.mit.edu/resources/KEMAR.html), MIT Media Laboratory, 1994, diffuse-field equalized. See Licenses/Kemar.txt. Room uses the reflection model from PXL Restore V09.
