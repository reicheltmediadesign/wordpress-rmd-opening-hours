import { __ } from '@wordpress/i18n';
import { InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	RangeControl,
	TextareaControl,
	ToggleControl,
} from '@wordpress/components';
import ServerSideRender from '@wordpress/server-side-render';

import {
	SetSelect,
	TriStateControl,
	usePreviewBlockProps,
} from '../shared/controls';

export default function Edit( { attributes, setAttributes } ) {
	const blockProps = usePreviewBlockProps();

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Notice', 'rmd-opening-hours' ) }>
					<SetSelect
						value={ attributes.setId }
						onChange={ ( setId ) => setAttributes( { setId } ) }
						allowAll
					/>
					<RangeControl
						label={ __( 'Lead time (days)', 'rmd-opening-hours' ) }
						help={ __(
							'0 uses the plugin setting. Periods can override this individually.',
							'rmd-opening-hours'
						) }
						value={ attributes.leadDays }
						onChange={ ( leadDays ) =>
							setAttributes( { leadDays: leadDays || 0 } )
						}
						min={ 0 }
						max={ 90 }
						__nextHasNoMarginBottom
						__next40pxDefaultSize
					/>
					<TriStateControl
						label={ __(
							'Visitors can dismiss the notice',
							'rmd-opening-hours'
						) }
						value={ attributes.dismissible }
						onChange={ ( dismissible ) =>
							setAttributes( { dismissible } )
						}
					/>
					<ToggleControl
						label={ __(
							'Show the dates of the period',
							'rmd-opening-hours'
						) }
						help={ __(
							'Turn off when the name already contains the dates. Leaves the placeholders {start} and {end} empty.',
							'rmd-opening-hours'
						) }
						checked={ attributes.showDates }
						onChange={ ( showDates ) =>
							setAttributes( { showDates } )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Compact (one line)',
							'rmd-opening-hours'
						) }
						help={ __(
							'Otherwise the hours start on a new line.',
							'rmd-opening-hours'
						) }
						checked={ attributes.compact }
						onChange={ ( compact ) => setAttributes( { compact } ) }
						__nextHasNoMarginBottom
					/>
					<TextareaControl
						label={ __( 'Text template', 'rmd-opening-hours' ) }
						help={ __(
							'Leave empty to use the plugin setting. Placeholders: {name}, {start}, {end}, {hours}, {note}, {set}.',
							'rmd-opening-hours'
						) }
						value={ attributes.template }
						onChange={ ( template ) =>
							setAttributes( { template } )
						}
						rows={ 3 }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<ServerSideRender
					block="rmd-opening-hours/notice"
					attributes={ { ...attributes, isPreview: true } }
					skipBlockSupportAttributes
				/>
			</div>
		</>
	);
}
