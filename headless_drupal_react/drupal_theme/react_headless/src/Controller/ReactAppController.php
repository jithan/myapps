<?php

namespace Drupal\react_headless\Controller;

use Drupal\Core\Controller\ControllerBase;

class ReactAppController extends ControllerBase {

  public function app() {
    return [
      '#theme' => 'page__react_app',
      '#attached' => [
        'library' => [
          'react_headless/react_app',
        ],
      ],
    ];
  }

}
