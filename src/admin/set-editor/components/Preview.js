import { __ } from '@wordpress/i18n';
import { useEffect, useState } from '@wordpress/element';
import { Spinner } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';

const DELAY = 300;

/**
 * Live preview as the website would show it. The server renders the unsaved
 * editor state, so layouts and styles look exactly like the front end.
 *
 * @param {Object} props
 * @param {Object} props.request     Body for the preview endpoint; must keep its identity while unchanged.
 * @param {string} props.description Explanation below the preview.
 * @param {string} props.emptyText   Shown when there is nothing to render.
 */
export default function Preview( { request, description, emptyText = '' } ) {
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
				data: request,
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
	}, [ request ] );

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
			{ html === '' && ! failed && emptyText && (
				<p className="rmd-oh-preview__empty">{ emptyText }</p>
			) }
			{ !! html && ! failed && (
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
			<p className="description">{ description }</p>
		</fieldset>
	);
}
