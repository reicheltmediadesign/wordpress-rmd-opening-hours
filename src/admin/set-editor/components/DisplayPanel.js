import { __ } from '@wordpress/i18n';
import { useMemo } from '@wordpress/element';
import { SelectControl, ToggleControl } from '@wordpress/components';

import Preview from './Preview';

export default function DisplayPanel( { config, data, value, onChange } ) {
	const set = ( patch ) => onChange( { ...value, ...patch } );
	const request = useMemo( () => ( { data } ), [ data ] );
	const toOptions = ( map ) =>
		Object.entries( map ).map( ( [ v, label ] ) => ( {
			value: v,
			label,
		} ) );

	return (
		<div className="rmd-oh-display">
			<p className="description">
				{ __(
					'Defaults for this set. Every block and shortcode can override them.',
					'rmd-opening-hours'
				) }
			</p>
			<div className="rmd-oh-display__body">
				<div className="rmd-oh-display__groups">
					<fieldset className="rmd-oh-display__group">
						<legend>
							{ __( 'Structure', 'rmd-opening-hours' ) }
						</legend>
						<div className="rmd-oh-display__fields">
							<SelectControl
								label={ __( 'Layout', 'rmd-opening-hours' ) }
								value={ value.layout }
								options={ toOptions( config.layouts ) }
								onChange={ ( next ) => set( { layout: next } ) }
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
							<SelectControl
								label={ __(
									'Week shown',
									'rmd-opening-hours'
								) }
								value={ value.week_mode }
								options={ [
									{
										value: 'current',
										label: __(
											'Current week (with holidays and periods)',
											'rmd-opening-hours'
										),
									},
									{
										value: 'regular',
										label: __(
											'Regular hours only',
											'rmd-opening-hours'
										),
									},
								] }
								onChange={ ( next ) =>
									set( { week_mode: next } )
								}
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
						</div>
					</fieldset>
					<fieldset className="rmd-oh-display__group">
						<legend>{ __( 'Format', 'rmd-opening-hours' ) }</legend>
						<div className="rmd-oh-display__fields">
							<SelectControl
								label={ __(
									'Time format',
									'rmd-opening-hours'
								) }
								value={ value.time_style }
								options={ toOptions( config.timeStyles ) }
								onChange={ ( next ) =>
									set( { time_style: next } )
								}
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
							<SelectControl
								label={ __( 'Day names', 'rmd-opening-hours' ) }
								value={ value.day_names }
								options={ toOptions( config.dayNames ) }
								onChange={ ( next ) =>
									set( { day_names: next } )
								}
								__nextHasNoMarginBottom
								__next40pxDefaultSize
							/>
						</div>
					</fieldset>
					<fieldset className="rmd-oh-display__group">
						<legend>
							{ __( 'Options', 'rmd-opening-hours' ) }
						</legend>
						<div className="rmd-oh-display__fields">
							<ToggleControl
								label={ __(
									'Group days with equal hours (Mon–Fri)',
									'rmd-opening-hours'
								) }
								checked={ !! value.group_days }
								onChange={ ( next ) =>
									set( { group_days: next } )
								}
								__nextHasNoMarginBottom
							/>
							<div className="rmd-oh-display__sub">
								<ToggleControl
									label={ __(
										'Also group equal days that are not adjacent (Mon, Wed)',
										'rmd-opening-hours'
									) }
									checked={
										!! value.group_days &&
										!! value.group_equal
									}
									disabled={ ! value.group_days }
									onChange={ ( next ) =>
										set( { group_equal: next } )
									}
									__nextHasNoMarginBottom
								/>
							</div>
							<ToggleControl
								label={ __(
									'Highlight today',
									'rmd-opening-hours'
								) }
								checked={ !! value.highlight_today }
								onChange={ ( next ) =>
									set( { highlight_today: next } )
								}
								__nextHasNoMarginBottom
							/>
							{ String( value.layout ).startsWith( 'table' ) && (
								<ToggleControl
									label={ __(
										'Table with border lines',
										'rmd-opening-hours'
									) }
									help={ __(
										'Clearly visible lines around every cell and around the table.',
										'rmd-opening-hours'
									) }
									checked={ !! value.table_borders }
									onChange={ ( next ) =>
										set( { table_borders: next } )
									}
									__nextHasNoMarginBottom
								/>
							) }
							<ToggleControl
								label={ __(
									'Show notes',
									'rmd-opening-hours'
								) }
								checked={ !! value.show_notes }
								onChange={ ( next ) =>
									set( { show_notes: next } )
								}
								__nextHasNoMarginBottom
							/>
							<ToggleControl
								label={ __(
									'Show a “Public holidays” row after Sunday',
									'rmd-opening-hours'
								) }
								help={ __(
									'Shows the rule for all holidays from the Holidays tab; hidden when holidays follow the regular hours.',
									'rmd-opening-hours'
								) }
								checked={ !! value.show_holidays }
								onChange={ ( next ) =>
									set( { show_holidays: next } )
								}
								__nextHasNoMarginBottom
							/>
						</div>
					</fieldset>
				</div>
				<Preview
					request={ request }
					description={ __(
						'Shows the current entries of all tabs, including unsaved changes. Colors and fonts follow your theme on the website.',
						'rmd-opening-hours'
					) }
				/>
			</div>
		</div>
	);
}
