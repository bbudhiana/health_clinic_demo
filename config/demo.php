<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Demo data reset
    |--------------------------------------------------------------------------
    | The public demo can restore itself to the state of the first deployment.
    | Set DEMO_RESET_ENABLED=false to disable the scheduled reset entirely.
    | DEMO_RESET_CRON uses the standard five-field cron syntax.
    */

    'reset_enabled' => (bool) env('DEMO_RESET_ENABLED', true),

    'reset_cron' => env('DEMO_RESET_CRON', '0 4 * * *'),
];
