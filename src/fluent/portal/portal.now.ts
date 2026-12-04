import '@servicenow/sdk/global'
import {
    Record,
    ScriptInclude,
    CatalogItemRecordProducer,
    SelectBoxVariable,
    MultiLineTextVariable,
    ReferenceVariable,
    SPWidget,
    SPPage,
} from '@servicenow/sdk/core'
import { student, faculty, adviser, gabay_admin } from '../security/roles.now'

// Phase 7c: Service Portal for students and faculty. Pages open in the standard portal:
//   /sp?id=x_2252533_gabay_support_plan   student: "Your support plan"
//   /sp?id=x_2252533_gabay_ask_support    student: "Ask for support" (self-referral)
//   /sp?id=x_2252533_gabay_raise_concern  faculty: "Raise a concern"
// Student-facing copy never says "at-risk", "risk score" or "risk level".

// Baseline instance records (queried on dev392788, 2026-11-28)
const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4' // sc_catalog "Service Catalog"
const SC_CAT_ITEM_WIDGET = '3c29786e87133200e0ef0cf888cb0bdf' // sp_widget "SC Catalog Item" (widget-sc-cat-item-v2)

const referralQueueWidget = SPWidget({
    $id: Now.ID['spw_referral_queue'], name: 'GABAY Referrals awaiting first contact', id: 'x_2252533_gabay_referral_queue_widget',
    serverScript: Now.include('./referral-queue/server.js'), htmlTemplate: Now.include('./referral-queue/template.html'),
    controllerAs: 'c', hasPreview: false,
})

SPPage({
    pageId: 'x_2252533_gabay_referral_queue', title: 'Referrals awaiting first contact', roles: [adviser, gabay_admin],
    containers: [{
        $id: Now.ID['spc_referral_queue'], name: 'Referral queue', semanticTag: 'main', order: 1,
        rows: [{ $id: Now.ID['spr_referral_queue'], order: 1, columns: [{
            $id: Now.ID['spcol_referral_queue'], size: 12, order: 1,
            instances: [{ $id: Now.ID['spi_referral_queue'], id: 'x_2252533_gabay_spi_referral_queue', widget: referralQueueWidget, order: 1 }],
        }] }],
    }],
})

// One open case per student: the producers call this to add a submission to an open case.
ScriptInclude({
    $id: Now.ID['si_gabay_portal'],
    name: 'GabayPortal',
    apiName: 'x_2252533_gabay.GabayPortal',
    accessibleFrom: 'package_private',
    active: true,
    description: 'Portal intake: adds a faculty concern or self-referral to the student\'s open case instead of opening a second one.',
    script: Now.include('../../server/portal/GabayPortal.server.js'),
})

// ---------- who may see each form (user criteria; GABAY admin included for testing) ----------
export const ucStudents = Record({
    $id: Now.ID['uc_gabay_students'],
    table: 'user_criteria',
    data: {
        name: 'GABAY students',
        active: true,
        role: [Now.ref('sys_user_role', { name: 'x_2252533_gabay.student' }), Now.ref('sys_user_role', { name: 'x_2252533_gabay.admin' })],
        match_all: false,
    },
})

export const ucFaculty = Record({
    $id: Now.ID['uc_gabay_faculty'],
    table: 'user_criteria',
    data: {
        name: 'GABAY faculty',
        active: true,
        role: [Now.ref('sys_user_role', { name: 'x_2252533_gabay.faculty' }), Now.ref('sys_user_role', { name: 'x_2252533_gabay.admin' })],
        match_all: false,
    },
})

export const supportCategory = Record({
    $id: Now.ID['sc_category_gabay'],
    table: 'sc_category',
    data: {
        title: 'Student support',
        description: 'Ask for support or raise a concern about a student.',
        sc_catalog: SERVICE_CATALOG,
        active: true,
    },
})

// ---------- record producers ----------
const TOPIC_CHOICES_STUDENT = {
    coursework: { label: 'My classes or coursework', sequence: 10 },
    attendance: { label: 'Keeping up with attendance', sequence: 20 },
    wellbeing: { label: 'How I am feeling', sequence: 30 },
    finances: { label: 'Money worries', sequence: 40 },
    other: { label: 'Something else', sequence: 50 },
}

const TOPIC_CHOICES_FACULTY = {
    attendance: { label: 'Missing classes', sequence: 10 },
    coursework: { label: 'Falling behind on coursework', sequence: 20 },
    wellbeing: { label: 'Seems withdrawn or unwell', sequence: 30 },
    finances: { label: 'Mentioned money worries', sequence: 40 },
    other: { label: 'Something else', sequence: 50 },
}

export const selfReferral = CatalogItemRecordProducer({
    $id: Now.ID['rp_self_referral'],
    name: 'Ask for support',
    shortDescription: 'Tell your adviser you would like some help. Every request is read.',
    description: 'Use this form if something is making school harder: classes, attendance, how you are feeling, or money. Your adviser will contact you to talk about options.',
    table: 'x_2252533_gabay_at_risk_case',
    catalogs: [SERVICE_CATALOG],
    categories: [supportCategory],
    availableFor: [ucStudents],
    hideAddToCart: true,
    hideAddToWishList: true,
    hideQuantitySelector: true,
    hideDeliveryTime: true,
    hideSaveAsDraft: true,
    hideAttachment: true,
    availability: 'both',
    script: Now.include('./producers/self-referral.js'),
    variables: {
        help_topic: SelectBoxVariable({
            question: 'What would you like help with?',
            order: 100,
            mandatory: true,
            choices: TOPIC_CHOICES_STUDENT,
            includeNone: true,
        }),
        help_details: MultiLineTextVariable({
            question: 'Tell us a bit more (optional)',
            helpText: 'Share only what you are comfortable with. Your adviser will talk with you before anything else happens.',
            order: 200,
            width: 100,
        }),
    },
})

export const facultyConcern = CatalogItemRecordProducer({
    $id: Now.ID['rp_faculty_concern'],
    name: 'Raise a concern about a student',
    shortDescription: 'Let a student\'s adviser know about something you noticed in class.',
    description: 'For students in your own classes. The student\'s adviser receives it and decides the next step.',
    table: 'x_2252533_gabay_at_risk_case',
    catalogs: [SERVICE_CATALOG],
    categories: [supportCategory],
    availableFor: [ucFaculty],
    hideAddToCart: true,
    hideAddToWishList: true,
    hideQuantitySelector: true,
    hideDeliveryTime: true,
    hideSaveAsDraft: true,
    hideAttachment: true,
    availability: 'both',
    script: Now.include('./producers/faculty-concern.js'),
    variables: {
        // The Student query rule and the faculty Student ACL limit this lookup to the faculty
        // member's own classes; the producer script checks it again on submit.
        concern_student: ReferenceVariable({
            question: 'Student',
            referenceTable: 'x_2252533_gabay_student',
            referenceQualCondition: 'active=true',
            attributes: 'ref_auto_completer=AJAXTableCompleter,ref_ac_columns=user;section,ref_ac_columns_search=true',
            helpText: 'Only students in your classes are listed. Search by student ID or name.',
            order: 100,
            mandatory: true,
        }),
        concern_topic: SelectBoxVariable({
            question: 'What have you noticed?',
            order: 200,
            mandatory: true,
            choices: TOPIC_CHOICES_FACULTY,
            includeNone: true,
        }),
        concern_details: MultiLineTextVariable({
            question: 'Describe what you observed',
            helpText: 'Stick to what you saw or heard, with dates if you have them. The adviser may share this with the student.',
            order: 300,
            mandatory: true,
            width: 100,
        }),
    },
})

// ---------- widgets ----------
export const supportPlanWidget = SPWidget({
    $id: Now.ID['spw_support_plan'],
    name: 'GABAY My support plan',
    id: 'x_2252533_gabay_support_plan_widget',
    description: 'Student view: own sent referrals, own self-referrals and campus services, in supportive wording.',
    serverScript: Now.include('./support-plan/server.js'),
    htmlTemplate: Now.include('./support-plan/template.html'),
    customCss: Now.include('./support-plan/style.scss'),
    hasPreview: false,
})

export const pageIntroWidget = SPWidget({
    $id: Now.ID['spw_page_intro'],
    name: 'GABAY page intro',
    id: 'x_2252533_gabay_page_intro',
    description: 'Heading, short explanation, optional links and urgent-help note.',
    htmlTemplate: Now.include('./page-intro/template.html'),
    customCss: Now.include('./page-intro/style.scss'),
    optionSchema: [
        { name: 'heading', label: 'Heading', type: 'string', section: 'Presentation' },
        { name: 'text', label: 'Text', type: 'string', section: 'Presentation' },
        { name: 'back_url', label: 'Back link URL', type: 'string', section: 'Presentation' },
        { name: 'back_label', label: 'Back link label', type: 'string', section: 'Presentation' },
        { name: 'action_url', label: 'Action link URL', type: 'string', section: 'Presentation' },
        { name: 'action_label', label: 'Action link label', type: 'string', section: 'Presentation' },
        { name: 'show_urgent_help', label: 'Show urgent help note', type: 'boolean', section: 'Behavior', defaultValue: 'false' },
        // Filled in Portal Designer (instance options) once confirmed; a bracketed placeholder shows until then.
        { name: 'tawag_paglaum', label: 'Tawag Paglaum-Centro Bisaya numbers', type: 'string', section: 'Data' },
        { name: 'guidance_contact', label: 'Guidance office contact', type: 'string', section: 'Data' },
    ],
    hasPreview: false,
})

export const myConcernsWidget = SPWidget({
    $id: Now.ID['spw_my_concerns'],
    name: 'GABAY Concerns you raised',
    id: 'x_2252533_gabay_my_concerns',
    description: 'Faculty view: status of the concerns they raised. No case details.',
    serverScript: Now.include('./my-concerns/server.js'),
    htmlTemplate: Now.include('./my-concerns/template.html'),
    customCss: Now.include('./my-concerns/style.scss'),
    hasPreview: false,
})

// ---------- pages ----------
SPPage({
    pageId: 'x_2252533_gabay_support_plan',
    title: 'Your support plan',
    shortDescription: 'GABAY student page: own support plan.',
    roles: [student, gabay_admin],
    containers: [
        {
            $id: Now.ID['spc_support_plan'],
            name: 'Support plan',
            semanticTag: 'main',
            order: 1,
            rows: [
                {
                    $id: Now.ID['spr_support_plan'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['spcol_support_plan'],
                            size: 12,
                            order: 1,
                            instances: [
                                { $id: Now.ID['spi_support_plan'], id: 'x_2252533_gabay_spi_support_plan', widget: supportPlanWidget, order: 1 },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})

SPPage({
    pageId: 'x_2252533_gabay_ask_support',
    title: 'Ask for support',
    shortDescription: 'GABAY student page: self-referral form.',
    roles: [student, gabay_admin],
    containers: [
        {
            $id: Now.ID['spc_ask_support'],
            name: 'Ask for support',
            semanticTag: 'main',
            order: 1,
            rows: [
                {
                    $id: Now.ID['spr_ask_support'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['spcol_ask_support'],
                            size: 12,
                            order: 1,
                            instances: [
                                {
                                    $id: Now.ID['spi_ask_intro'],
                                    id: 'x_2252533_gabay_spi_ask_intro',
                                    widget: pageIntroWidget,
                                    order: 1,
                                    widgetParameters: {
                                        heading: 'Ask for support',
                                        text: 'If something is making school harder, tell your adviser here. There is no wrong reason to ask. Your adviser will contact you to talk about what could help.',
                                        back_url: '?id=x_2252533_gabay_support_plan',
                                        back_label: 'Your support plan',
                                        show_urgent_help: 'true',
                                    },
                                },
                                {
                                    $id: Now.ID['spi_ask_form'],
                                    id: 'x_2252533_gabay_spi_ask_form',
                                    widget: SC_CAT_ITEM_WIDGET,
                                    order: 2,
                                    widgetParameters: { sys_id: `${selfReferral.$id}` },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})

SPPage({
    pageId: 'x_2252533_gabay_raise_concern',
    title: 'Raise a concern',
    shortDescription: 'GABAY faculty page: raise a concern about a student and see its status.',
    roles: [faculty, gabay_admin],
    containers: [
        {
            $id: Now.ID['spc_raise_concern'],
            name: 'Raise a concern',
            semanticTag: 'main',
            order: 1,
            rows: [
                {
                    $id: Now.ID['spr_raise_concern'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['spcol_raise_concern'],
                            size: 12,
                            order: 1,
                            instances: [
                                {
                                    $id: Now.ID['spi_concern_intro'],
                                    id: 'x_2252533_gabay_spi_concern_intro',
                                    widget: pageIntroWidget,
                                    order: 1,
                                    widgetParameters: {
                                        heading: 'Raise a concern',
                                        text: 'Noticed a student in your class who might need support? Let their adviser know. The adviser reviews it within 3 business days and decides the next step with the student.',
                                        action_url: '?id=x_2252533_gabay_upload',
                                        action_label: 'Upload class records',
                                        show_urgent_help: 'true',
                                    },
                                },
                                {
                                    $id: Now.ID['spi_concern_form'],
                                    id: 'x_2252533_gabay_spi_concern_form',
                                    widget: SC_CAT_ITEM_WIDGET,
                                    order: 2,
                                    widgetParameters: { sys_id: `${facultyConcern.$id}` },
                                },
                                {
                                    $id: Now.ID['spi_my_concerns'],
                                    id: 'x_2252533_gabay_spi_my_concerns',
                                    widget: myConcernsWidget,
                                    order: 3,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})

// ---------- Phase 8: Upload class records (faculty, admin) ----------
export const uploadWidget = SPWidget({
    $id: Now.ID['spw_upload'],
    name: 'GABAY Upload class records',
    id: 'x_2252533_gabay_upload_records',
    description: 'Template downloads, file upload (class roster, attendance, assessments), upload status and rejected lines.',
    serverScript: Now.include('./upload/server.js'),
    clientScript: Now.include('./upload/client.js'),
    htmlTemplate: Now.include('./upload/template.html'),
    customCss: Now.include('./upload/style.scss'),
    controllerAs: 'c',
    hasPreview: false,
})

SPPage({
    pageId: 'x_2252533_gabay_upload',
    title: 'Upload class records',
    shortDescription: 'GABAY faculty page: upload class rosters, attendance and assessments from the templates.',
    roles: [faculty, gabay_admin],
    containers: [
        {
            $id: Now.ID['spc_upload'],
            name: 'Upload class records',
            semanticTag: 'main',
            order: 1,
            rows: [
                {
                    $id: Now.ID['spr_upload'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['spcol_upload'],
                            size: 12,
                            order: 1,
                            instances: [
                                {
                                    $id: Now.ID['spi_upload_intro'],
                                    id: 'x_2252533_gabay_spi_upload_intro',
                                    widget: pageIntroWidget,
                                    order: 1,
                                    widgetParameters: {
                                        heading: 'Upload class records',
                                        text: 'GABAY only knows what you upload: your class roster, attendance and assessment scores. Use the templates below. Each upload is checked line by line; you will see what was saved and the reason for any line that was not.',
                                        back_url: '?id=x_2252533_gabay_raise_concern',
                                        back_label: 'Raise a concern',
                                    },
                                },
                                { $id: Now.ID['spi_upload'], id: 'x_2252533_gabay_spi_upload', widget: uploadWidget, order: 2 },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
