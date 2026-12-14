import { __ } from '@wordpress/i18n';
import { useEffect, useState } from '@wordpress/element';
import { Spinner } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';

const DELAY = 300;

/**
 * Live preview of the set as the website would show it. The server renders
 * the unsaved editor state, so layouts and options look exactly like the
 * front end.
 *
 * @param {Object} props
 * @param {Object} props.data Whole set as held by the editor.
 */
export default function DisplayPreview( { data } ) {
	const [ html, setHtml ] = useState( null );
	const [ failed, setFailed ] = useState( false );
	const [ loading, setLoading ] = useState( true );

	useEffect( () => {
		const controller =
			typeof AbortController === 'undefined'
				? null
				: new AbortController();
		setLoading( true );

		const timer = setTimeout( () => {
			apiFetch( {
				path: '/rmd-opening-hours/v1/preview',
				method: 'POST',
				data: { data },
				signal: controller?.signal,
			} )
				.then( ( response ) => {
					setHtml( String( response?.html ?? '' ) );
					setFailed( false );
					setLoading( false );
				} )
				.catch( ( error ) => {
					if ( error?.name === 'AbortError' ) {
						return;
					}
					setFailed( true );
					setLoading( false );
				} );
		}, DELAY );

		return () => {
			clearTimeout( timer );
			controller?.abort();
		};
	}, [ data ] );

	return (
		<fieldset className="rmd-oh-display__group rmd-oh-preview">
			<legend>{ __( 'Preview', 'rmd-opening-hours' ) }</legend>
			{ failed && (
				<p className="rmd-oh-preview__error">
					{ __(
						'The preview could not be loaded.',
						'rmd-opening-hours'
					) }
				</p>
			) }
			{ html === null && ! failed && <Spinner /> }
			{ html !== null && ! failed && (
				<div
					className={
						loading
							? 'rmd-oh-preview__canvas is-loading'
							: 'rmd-oh-preview__canvas'
					}
					// Markup comes from the plugin's own renderer, which escapes all values.
					dangerouslySetInnerHTML={ { __html: html } }
				/>
			) }
			<p className="description">
				{ __(
					'Shows the current entries of all tabs, including unsaved changes. Colors and fonts follow your theme on the website.',
					'rmd-opening-hours'
				) }
			</p>
		</fieldset>
	);
}
