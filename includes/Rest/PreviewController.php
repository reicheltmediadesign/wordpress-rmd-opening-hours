<?php
/**
 * POST /rmd-opening-hours/v1/preview – renders the opening hours (or, with
 * "notice", the notice of the first period) for the unsaved state of the set
 * editor. Nothing is stored; the payload runs
 * through the Validator like a save would.
 *
 * @package RMD\OpeningHours
 */

namespace RMD\OpeningHours\Rest;

use RMD\OpeningHours\Admin\SaveHandler;
use RMD\OpeningHours\Capabilities;
use RMD\OpeningHours\Domain\SetData;
use RMD\OpeningHours\ExportImport;
use RMD\OpeningHours\Render\NoticeRenderer;
use RMD\OpeningHours\Render\Renderer;
use RMD\OpeningHours\Settings;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

defined( 'ABSPATH' ) || exit;

final class PreviewController {

	public static function init(): void {
		add_action( 'rest_api_init', [ self::class, 'register_routes' ] );
	}

	public static function register_routes(): void {
		register_rest_route(
			SetsController::NAMESPACE,
			'/preview',
			[
				'methods'             => 'POST',
				'callback'            => [ self::class, 'preview' ],
				'permission_callback' => static fn(): bool => current_user_can( Capabilities::CAP ),
			]
		);
	}

	public static function preview( WP_REST_Request $request ) {
		if ( strlen( $request->get_body() ) > SaveHandler::MAX_BYTES ) {
			return new WP_Error( 'rmd_oh_payload_too_large', __( 'The preview data is too large.', 'rmd-opening-hours' ), [ 'status' => 413 ] );
		}

		$raw = $request->get_json_params();
		if ( ! is_array( $raw ) || ! is_array( $raw['data'] ?? null ) ) {
			return new WP_Error( 'rmd_oh_invalid_payload', __( 'The preview data is invalid.', 'rmd-opening-hours' ), [ 'status' => 400 ] );
		}

		$result = ExportImport::validator()->normalize_set( $raw['data'], (string) Settings::get( 'default_state', 'SN' ) );
		$set    = SetData::from_arrays( 0, 'preview', '', $result['data'] );
		$html   = ! empty( $raw['notice'] ) ? NoticeRenderer::preview( $set ) : Renderer::render( $set );

		$response = new WP_REST_Response( [ 'html' => $html ] );
		$response->header( 'Cache-Control', 'no-store' );
		return $response;
	}
}
