/**
 * @file
 * Pattern Aperture: split the title into words (Drupal.Vvj.splitText) so
 * each word rises on its own. The full title stays the accessible name.
 * Without this script the title rises as one line with the rest.
 *
 * @license SPDX-License-Identifier: GPL-2.0-or-later
 *
 * @param {Object} Drupal
 *   The Drupal global object.
 * @param {Function} once
 *   Core's once() helper, so each element is set up one time.
 */

((Drupal, once) => {
  Drupal.behaviors.vvjPatternVvjhAperture = {
    attach(context) {
      once(
        'vvj-pattern-vvjh-aperture',
        '.vvj-pattern--vvjh-aperture',
        context,
      ).forEach((root) => {
        root
          .querySelectorAll('.vvj-title')
          .forEach((title) => Drupal.Vvj.splitText(title));
      });
    },
  };
})(Drupal, once);
