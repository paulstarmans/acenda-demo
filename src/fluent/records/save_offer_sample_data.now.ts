import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample Save Offer Records

export const save_offer_ph30 = Record({
    $id: Now.ID['save_offer_ph30'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'PH30',
        x_snc_acenda_crm_e_offer_name: 'Premium Holiday - 30 Days',
        x_snc_acenda_crm_e_offer_type: 'premium_holiday',
        x_snc_acenda_crm_e_max_value: 500,
        x_snc_acenda_crm_e_approval_threshold: 200,
        x_snc_acenda_crm_e_validity_days: 30,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: 'Premium holiday for 30 days - no premiums due during this period',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron',
    },
})

export const save_offer_ph60 = Record({
    $id: Now.ID['save_offer_ph60'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'PH60',
        x_snc_acenda_crm_e_offer_name: 'Premium Holiday - 60 Days',
        x_snc_acenda_crm_e_offer_type: 'premium_holiday',
        x_snc_acenda_crm_e_max_value: 1000,
        x_snc_acenda_crm_e_approval_threshold: 500,
        x_snc_acenda_crm_e_validity_days: 60,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: 'Extended premium holiday for 60 days - no premiums due during this period',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron, Resolution',
    },
})

export const save_offer_pd10 = Record({
    $id: Now.ID['save_offer_pd10'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'PD10',
        x_snc_acenda_crm_e_offer_name: '10% Premium Discount',
        x_snc_acenda_crm_e_offer_type: 'premium_discount',
        x_snc_acenda_crm_e_max_value: 300,
        x_snc_acenda_crm_e_approval_threshold: 150,
        x_snc_acenda_crm_e_validity_days: 365,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: '10% discount on premium payments for qualifying policies',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma, Super',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron',
    },
})

export const save_offer_pp12 = Record({
    $id: Now.ID['save_offer_pp12'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'PP12',
        x_snc_acenda_crm_e_offer_name: '12 Month Payment Plan',
        x_snc_acenda_crm_e_offer_type: 'payment_plan',
        x_snc_acenda_crm_e_max_value: 0,
        x_snc_acenda_crm_e_approval_threshold: 0,
        x_snc_acenda_crm_e_validity_days: 30,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: 'Extended payment plan allowing 12 monthly instalments',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma, Super',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron, Resolution',
    },
})

export const save_offer_gc100 = Record({
    $id: Now.ID['save_offer_gc100'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'GC100',
        x_snc_acenda_crm_e_offer_name: 'Goodwill Credit $100',
        x_snc_acenda_crm_e_offer_type: 'goodwill_credit',
        x_snc_acenda_crm_e_max_value: 100,
        x_snc_acenda_crm_e_approval_threshold: 100,
        x_snc_acenda_crm_e_validity_days: 30,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: '$100 goodwill credit applied to customer account',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma, Super',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron, Resolution',
    },
})

export const save_offer_gc250 = Record({
    $id: Now.ID['save_offer_gc250'],
    table: 'x_snc_acenda_crm_e_save_offer',
    data: {
        x_snc_acenda_crm_e_offer_code: 'GC250',
        x_snc_acenda_crm_e_offer_name: 'Goodwill Credit $250',
        x_snc_acenda_crm_e_offer_type: 'goodwill_credit',
        x_snc_acenda_crm_e_max_value: 250,
        x_snc_acenda_crm_e_approval_threshold: 0,
        x_snc_acenda_crm_e_validity_days: 30,
        x_snc_acenda_crm_e_active: true,
        x_snc_acenda_crm_e_requires_approval: true,
        x_snc_acenda_crm_e_min_value: 0,
        x_snc_acenda_crm_e_description: '$250 goodwill credit applied to customer account - requires manager approval',
        x_snc_acenda_crm_e_applicable_products: 'Life, IP, TPD, Trauma, Super',
        x_snc_acenda_crm_e_applicable_brands: 'Acenda, Asteron, Resolution',
    },
})