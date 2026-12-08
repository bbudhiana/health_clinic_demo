<?php

/*
|--------------------------------------------------------------------------
| Editable website content
|--------------------------------------------------------------------------
| Every field below is editable in the admin panel and rendered on the
| public website. Defaults are used until an admin saves a value.
| Types: text, textarea, image, toggle.
*/

return [
    'groups' => [
        'home' => [
            'label' => 'Homepage',
            'description' => 'Hero, statistics, sections and calls to action.',
            'fields' => [
                ['key' => 'hero_eyebrow', 'label' => 'Hero eyebrow', 'type' => 'text', 'section' => 'Hero', 'default' => 'Aesthetic Medicine · Ginza, Tokyo'],
                ['key' => 'hero_title', 'label' => 'Hero title', 'type' => 'text', 'section' => 'Hero', 'default' => 'The art of beauty,'],
                ['key' => 'hero_emphasis', 'label' => 'Hero italic line', 'type' => 'text', 'section' => 'Hero', 'default' => 'the science of longevity'],
                ['key' => 'hero_subtitle', 'label' => 'Hero paragraph', 'type' => 'textarea', 'section' => 'Hero', 'default' => 'A quiet, considered approach to aesthetic medicine — combining advanced technology with an unmistakably human touch.'],
                ['key' => 'hero_image', 'label' => 'Hero image', 'type' => 'image', 'section' => 'Hero', 'default' => '/images/hero.jpg'],
                ['key' => 'hero_cta', 'label' => 'Primary button label', 'type' => 'text', 'section' => 'Hero', 'default' => 'Book a consultation'],
                ['key' => 'hero_cta_secondary', 'label' => 'Secondary button label', 'type' => 'text', 'section' => 'Hero', 'default' => 'Explore treatments'],
                ['key' => 'hero_note', 'label' => 'Hero footnote', 'type' => 'text', 'section' => 'Hero', 'default' => 'By appointment only · English & Japanese spoken'],

                ['key' => 'stat_1_value', 'label' => 'Statistic 1 value', 'type' => 'text', 'section' => 'Statistics', 'default' => '12'],
                ['key' => 'stat_1_label', 'label' => 'Statistic 1 label', 'type' => 'text', 'section' => 'Statistics', 'default' => 'Years of quiet excellence'],
                ['key' => 'stat_2_value', 'label' => 'Statistic 2 value', 'type' => 'text', 'section' => 'Statistics', 'default' => '15k'],
                ['key' => 'stat_2_label', 'label' => 'Statistic 2 label', 'type' => 'text', 'section' => 'Statistics', 'default' => 'Treatments performed'],
                ['key' => 'stat_3_value', 'label' => 'Statistic 3 value', 'type' => 'text', 'section' => 'Statistics', 'default' => '98%'],
                ['key' => 'stat_3_label', 'label' => 'Statistic 3 label', 'type' => 'text', 'section' => 'Statistics', 'default' => 'Would recommend us'],
                ['key' => 'stat_4_value', 'label' => 'Statistic 4 value', 'type' => 'text', 'section' => 'Statistics', 'default' => '40+'],
                ['key' => 'stat_4_label', 'label' => 'Statistic 4 label', 'type' => 'text', 'section' => 'Statistics', 'default' => 'International patients'],

                ['key' => 'intro_eyebrow', 'label' => 'Intro eyebrow', 'type' => 'text', 'section' => 'Introduction', 'default' => 'The clinic'],
                ['key' => 'intro_title', 'label' => 'Intro title', 'type' => 'text', 'section' => 'Introduction', 'default' => 'Beauty, approached'],
                ['key' => 'intro_emphasis', 'label' => 'Intro italic line', 'type' => 'text', 'section' => 'Introduction', 'default' => 'with intention.'],
                ['key' => 'intro_text', 'label' => 'Intro paragraph', 'type' => 'textarea', 'section' => 'Introduction', 'default' => 'Lumière is a private aesthetic clinic in the heart of Ginza. We believe the most beautiful results are the ones nobody can quite name — skin that looks rested, features that feel like your own, confidence that settles quietly.'],
                ['key' => 'intro_secondary', 'label' => 'Intro secondary paragraph', 'type' => 'textarea', 'section' => 'Introduction', 'default' => 'Our physicians combine medical precision with a gentle, holistic sensibility. Every plan begins with listening, and every treatment is calibrated to you.'],
                ['key' => 'intro_image', 'label' => 'Intro image', 'type' => 'image', 'section' => 'Introduction', 'default' => '/images/intro.jpg'],
                ['key' => 'intro_signature', 'label' => 'Signature name', 'type' => 'text', 'section' => 'Introduction', 'default' => 'Dr. Aiko Tanaka'],
                ['key' => 'intro_signature_role', 'label' => 'Signature role', 'type' => 'text', 'section' => 'Introduction', 'default' => 'Founder & Medical Director'],
                ['key' => 'intro_cta', 'label' => 'Intro link label', 'type' => 'text', 'section' => 'Introduction', 'default' => 'Our philosophy'],

                ['key' => 'treatments_eyebrow', 'label' => 'Treatments eyebrow', 'type' => 'text', 'section' => 'Treatments', 'default' => 'What we do'],
                ['key' => 'treatments_title', 'label' => 'Treatments title', 'type' => 'text', 'section' => 'Treatments', 'default' => 'Considered treatments'],
                ['key' => 'treatments_emphasis', 'label' => 'Treatments italic line', 'type' => 'text', 'section' => 'Treatments', 'default' => 'for lasting results'],
                ['key' => 'treatments_intro', 'label' => 'Treatments intro', 'type' => 'textarea', 'section' => 'Treatments', 'default' => 'From subtle refreshment to regenerative care, each protocol is tailored after a personal consultation.'],

                ['key' => 'philosophy_eyebrow', 'label' => 'Philosophy eyebrow', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Our philosophy'],
                ['key' => 'philosophy_title', 'label' => 'Philosophy title', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Less, but better.'],
                ['key' => 'philosophy_text', 'label' => 'Philosophy paragraph', 'type' => 'textarea', 'section' => 'Philosophy', 'default' => 'We are not here to change who you are. We are here to help you look like the most rested, luminous version of yourself — with treatments chosen for how they will age with you.'],
                ['key' => 'philosophy_quote', 'label' => 'Philosophy quote', 'type' => 'textarea', 'section' => 'Philosophy', 'default' => 'The best aesthetic work is invisible. What remains is presence.'],
                ['key' => 'philosophy_quote_author', 'label' => 'Quote author', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Dr. Aiko Tanaka'],
                ['key' => 'philosophy_image', 'label' => 'Philosophy image', 'type' => 'image', 'section' => 'Philosophy', 'default' => '/images/philosophy.jpg'],
                ['key' => 'pillar_1_title', 'label' => 'Pillar 1 title', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Medical rigour'],
                ['key' => 'pillar_1_text', 'label' => 'Pillar 1 text', 'type' => 'textarea', 'section' => 'Philosophy', 'default' => 'Physician-led care, evidence-based protocols and pharmaceutical-grade products only.'],
                ['key' => 'pillar_2_title', 'label' => 'Pillar 2 title', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Natural restraint'],
                ['key' => 'pillar_2_text', 'label' => 'Pillar 2 text', 'type' => 'textarea', 'section' => 'Philosophy', 'default' => 'Conservative dosing and a long view — so results never arrive before you do.'],
                ['key' => 'pillar_3_title', 'label' => 'Pillar 3 title', 'type' => 'text', 'section' => 'Philosophy', 'default' => 'Total wellbeing'],
                ['key' => 'pillar_3_text', 'label' => 'Pillar 3 text', 'type' => 'textarea', 'section' => 'Philosophy', 'default' => 'Skin, nutrition, sleep and stress are one system. We treat them that way.'],

                ['key' => 'doctors_eyebrow', 'label' => 'Team eyebrow', 'type' => 'text', 'section' => 'Team', 'default' => 'The physicians'],
                ['key' => 'doctors_title', 'label' => 'Team title', 'type' => 'text', 'section' => 'Team', 'default' => 'Care, in expert hands'],
                ['key' => 'doctors_intro', 'label' => 'Team intro', 'type' => 'textarea', 'section' => 'Team', 'default' => 'A small, dedicated team of physicians and aestheticians who know your face — and your history — personally.'],

                ['key' => 'testimonials_eyebrow', 'label' => 'Testimonials eyebrow', 'type' => 'text', 'section' => 'Testimonials', 'default' => 'In their words'],
                ['key' => 'testimonials_title', 'label' => 'Testimonials title', 'type' => 'text', 'section' => 'Testimonials', 'default' => 'Quiet confidence'],
                ['key' => 'testimonials_intro', 'label' => 'Testimonials intro', 'type' => 'textarea', 'section' => 'Testimonials', 'default' => 'Private letters from the people who trust us with their care.'],

                ['key' => 'faq_eyebrow', 'label' => 'FAQ eyebrow', 'type' => 'text', 'section' => 'FAQ', 'default' => 'Good to know'],
                ['key' => 'faq_title', 'label' => 'FAQ title', 'type' => 'text', 'section' => 'FAQ', 'default' => 'Questions, answered'],
                ['key' => 'faq_intro', 'label' => 'FAQ intro', 'type' => 'textarea', 'section' => 'FAQ', 'default' => 'If your question is not here, our concierge is happy to help.'],

                ['key' => 'cta_eyebrow', 'label' => 'Closing CTA eyebrow', 'type' => 'text', 'section' => 'Closing call to action', 'default' => 'Begin'],
                ['key' => 'cta_title', 'label' => 'Closing CTA title', 'type' => 'text', 'section' => 'Closing call to action', 'default' => 'Your consultation'],
                ['key' => 'cta_emphasis', 'label' => 'Closing CTA italic line', 'type' => 'text', 'section' => 'Closing call to action', 'default' => 'starts with a conversation.'],
                ['key' => 'cta_text', 'label' => 'Closing CTA text', 'type' => 'textarea', 'section' => 'Closing call to action', 'default' => 'Tell us what you would like to feel different. We will take the time to understand, advise honestly, and design a plan that is entirely yours.'],
            ],
        ],

        'about' => [
            'label' => 'About page',
            'description' => 'The story, values and portraits shown on the About page.',
            'fields' => [
                ['key' => 'about_eyebrow', 'label' => 'Hero eyebrow', 'type' => 'text', 'section' => 'Hero', 'default' => 'About Lumière'],
                ['key' => 'about_title', 'label' => 'Hero title', 'type' => 'text', 'section' => 'Hero', 'default' => 'A clinic built around'],
                ['key' => 'about_emphasis', 'label' => 'Hero italic line', 'type' => 'text', 'section' => 'Hero', 'default' => 'the person, not the procedure.'],
                ['key' => 'about_text', 'label' => 'Hero paragraph', 'type' => 'textarea', 'section' => 'Hero', 'default' => 'Founded in 2014, Lumière brings together aesthetic medicine, regenerative science and the quiet rituals of a private spa. One address in Ginza, a small team, and a deliberately unhurried way of working.'],
                ['key' => 'about_image', 'label' => 'Hero image', 'type' => 'image', 'section' => 'Hero', 'default' => '/images/about.jpg'],

                ['key' => 'story_title', 'label' => 'Story title', 'type' => 'text', 'section' => 'Story', 'default' => 'From a single room to a house of care'],
                ['key' => 'story_text', 'label' => 'Story paragraph 1', 'type' => 'textarea', 'section' => 'Story', 'default' => 'Lumière began with a simple observation: aesthetic medicine had become fast, transactional and loud. We wanted the opposite — a place where patients are known, results are subtle, and nobody is sold a treatment they do not need.'],
                ['key' => 'story_text_secondary', 'label' => 'Story paragraph 2', 'type' => 'textarea', 'section' => 'Story', 'default' => 'Today our team of physicians, nurses and aestheticians cares for patients from more than forty countries. The technology has evolved; the philosophy has not.'],
                ['key' => 'story_image', 'label' => 'Story image', 'type' => 'image', 'section' => 'Story', 'default' => '/images/story.jpg'],

                ['key' => 'value_1_title', 'label' => 'Value 1 title', 'type' => 'text', 'section' => 'Values', 'default' => 'Listen first'],
                ['key' => 'value_1_text', 'label' => 'Value 1 text', 'type' => 'textarea', 'section' => 'Values', 'default' => 'Every relationship starts with an unhurried consultation and an honest conversation about what is possible.'],
                ['key' => 'value_2_title', 'label' => 'Value 2 title', 'type' => 'text', 'section' => 'Values', 'default' => 'Do less, better'],
                ['key' => 'value_2_text', 'label' => 'Value 2 text', 'type' => 'textarea', 'section' => 'Values', 'default' => 'We favour the smallest effective intervention, sequenced over time, never stacked for the sake of a result.'],
                ['key' => 'value_3_title', 'label' => 'Value 3 title', 'type' => 'text', 'section' => 'Values', 'default' => 'Stay curious'],
                ['key' => 'value_3_text', 'label' => 'Value 3 text', 'type' => 'textarea', 'section' => 'Values', 'default' => 'Continuous training in regenerative medicine, energy devices and holistic longevity keeps our care current.'],

                ['key' => 'about_quote', 'label' => 'Closing quote', 'type' => 'textarea', 'section' => 'Quote', 'default' => 'We measure success by how little our patients need us — and how well they feel when they leave.'],
                ['key' => 'about_quote_author', 'label' => 'Quote author', 'type' => 'text', 'section' => 'Quote', 'default' => 'Dr. Aiko Tanaka, Founder'],
            ],
        ],

        'contact' => [
            'label' => 'Contact & visit',
            'description' => 'Address, hours and details used across the website.',
            'fields' => [
                ['key' => 'contact_eyebrow', 'label' => 'Contact eyebrow', 'type' => 'text', 'section' => 'Contact page', 'default' => 'Visit us'],
                ['key' => 'contact_title', 'label' => 'Contact title', 'type' => 'text', 'section' => 'Contact page', 'default' => 'A quiet corner of Ginza'],
                ['key' => 'contact_text', 'label' => 'Contact intro', 'type' => 'textarea', 'section' => 'Contact page', 'default' => 'Our concierge will confirm your appointment within one business day. For urgent enquiries, please call us directly.'],
                ['key' => 'contact_address', 'label' => 'Address', 'type' => 'textarea', 'section' => 'Details', 'default' => "Lumière Aesthetic Clinic\n5F, 6-4-8 Ginza, Chuo-ku\nTokyo 104-0061, Japan"],
                ['key' => 'contact_phone', 'label' => 'Phone', 'type' => 'text', 'section' => 'Details', 'default' => '+81 3 5555 0142'],
                ['key' => 'contact_email', 'label' => 'Email', 'type' => 'text', 'section' => 'Details', 'default' => 'concierge@lumiere-clinic.jp'],
                ['key' => 'hours_weekday', 'label' => 'Weekday hours', 'type' => 'text', 'section' => 'Hours', 'default' => 'Monday – Friday · 10:00 – 19:00'],
                ['key' => 'hours_saturday', 'label' => 'Saturday hours', 'type' => 'text', 'section' => 'Hours', 'default' => 'Saturday · 10:00 – 17:00'],
                ['key' => 'hours_sunday', 'label' => 'Sunday hours', 'type' => 'text', 'section' => 'Hours', 'default' => 'Sunday & public holidays · Closed'],
                ['key' => 'contact_directions', 'label' => 'Directions', 'type' => 'textarea', 'section' => 'Details', 'default' => 'Three minutes from Ginza Station, Exit A5. Please take the elevator to the fifth floor.'],
                ['key' => 'contact_map_url', 'label' => 'Map embed URL', 'type' => 'text', 'section' => 'Details', 'default' => 'https://www.google.com/maps?q=Ginza,Chuo-ku,Tokyo&output=embed'],
                ['key' => 'contact_form_note', 'label' => 'Form note', 'type' => 'text', 'section' => 'Form', 'default' => 'Your information is kept private and never shared.'],
                ['key' => 'contact_response_time', 'label' => 'Response time', 'type' => 'text', 'section' => 'Form', 'default' => 'We reply within one business day.'],
            ],
        ],

        'general' => [
            'label' => 'Site settings',
            'description' => 'Brand name, navigation labels, social links, footer and SEO.',
            'fields' => [
                ['key' => 'site_name', 'label' => 'Site name', 'type' => 'text', 'section' => 'Identity', 'default' => 'Lumière'],
                ['key' => 'site_full_name', 'label' => 'Full clinic name', 'type' => 'text', 'section' => 'Identity', 'default' => 'Lumière Aesthetic Clinic'],
                ['key' => 'site_tagline', 'label' => 'Tagline', 'type' => 'text', 'section' => 'Identity', 'default' => 'Aesthetic Medicine & Longevity'],
                ['key' => 'site_phone', 'label' => 'Phone (header/footer)', 'type' => 'text', 'section' => 'Identity', 'default' => '+81 3 5555 0142'],
                ['key' => 'site_email', 'label' => 'Email (header/footer)', 'type' => 'text', 'section' => 'Identity', 'default' => 'concierge@lumiere-clinic.jp'],
                ['key' => 'instagram_url', 'label' => 'Instagram URL', 'type' => 'text', 'section' => 'Social', 'default' => 'https://instagram.com'],
                ['key' => 'facebook_url', 'label' => 'Facebook URL', 'type' => 'text', 'section' => 'Social', 'default' => 'https://facebook.com'],
                ['key' => 'line_url', 'label' => 'LINE URL', 'type' => 'text', 'section' => 'Social', 'default' => 'https://line.me'],
                ['key' => 'nav_about', 'label' => 'Nav: about', 'type' => 'text', 'section' => 'Navigation', 'default' => 'The Clinic'],
                ['key' => 'nav_treatments', 'label' => 'Nav: treatments', 'type' => 'text', 'section' => 'Navigation', 'default' => 'Treatments'],
                ['key' => 'nav_team', 'label' => 'Nav: team', 'type' => 'text', 'section' => 'Navigation', 'default' => 'Physicians'],
                ['key' => 'nav_contact', 'label' => 'Nav: contact', 'type' => 'text', 'section' => 'Navigation', 'default' => 'Visit'],
                ['key' => 'nav_cta', 'label' => 'Nav button label', 'type' => 'text', 'section' => 'Navigation', 'default' => 'Book now'],
                ['key' => 'footer_text', 'label' => 'Footer paragraph', 'type' => 'textarea', 'section' => 'Footer', 'default' => 'A private aesthetic clinic in Ginza, Tokyo. Physician-led care, quietly delivered.'],
                ['key' => 'footer_copyright', 'label' => 'Copyright line', 'type' => 'text', 'section' => 'Footer', 'default' => '© 2026 Lumière Aesthetic Clinic. All rights reserved.'],
                ['key' => 'seo_title', 'label' => 'SEO title', 'type' => 'text', 'section' => 'SEO', 'default' => 'Lumière · Aesthetic Medicine & Longevity, Ginza Tokyo'],
                ['key' => 'seo_description', 'label' => 'SEO description', 'type' => 'textarea', 'section' => 'SEO', 'default' => 'A private aesthetic clinic in Ginza, Tokyo. Advanced skin, injectable, body and regenerative treatments delivered with quiet precision.'],
            ],
        ],

        'chatbot' => [
            'label' => 'AI concierge',
            'description' => 'Configure the website chatbot. It answers from your treatments, FAQs and contact details.',
            'fields' => [
                ['key' => 'chatbot_enabled', 'label' => 'Chatbot enabled', 'type' => 'toggle', 'section' => 'Behaviour', 'default' => '1'],
                ['key' => 'chatbot_name', 'label' => 'Assistant name', 'type' => 'text', 'section' => 'Behaviour', 'default' => 'Miu · Clinic Concierge'],
                ['key' => 'chatbot_greeting', 'label' => 'Greeting message', 'type' => 'textarea', 'section' => 'Behaviour', 'default' => 'Welcome to Lumière. I can help with treatments, pricing, opening hours or booking a consultation. How may I assist you today?'],
                ['key' => 'chatbot_note', 'label' => 'Small print', 'type' => 'text', 'section' => 'Behaviour', 'default' => 'AI concierge · For medical advice, please consult our physicians.'],
                ['key' => 'chatbot_quick_replies', 'label' => 'Quick replies (one per line)', 'type' => 'textarea', 'section' => 'Behaviour', 'default' => "Popular treatments\nOpening hours\nWhere are you located?\nBook a consultation"],
                ['key' => 'chatbot_system_prompt', 'label' => 'System prompt', 'type' => 'textarea', 'section' => 'AI', 'default' => 'You are Miu, the calm and elegant concierge for Lumière Aesthetic Clinic in Ginza, Tokyo. Answer briefly and warmly in the language of the visitor. Recommend a consultation for medical questions. Never invent prices, availability or medical claims.'],
            ],
        ],
    ],
];
