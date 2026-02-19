import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['8c903ff62b0772d0ae69f9bdc891bfab'],
    localOrExisting: 'Existing',
    type: 'ux_route',
    operation: 'read',
    roles: ['canvas_user'],
    table: 'now',
    field: 'bdm-partner-management.*',
})
