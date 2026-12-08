<?php

namespace Database\Seeders;

use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Testimonial;
use App\Models\Treatment;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $treatments = [
            [
                'title' => 'Signature Facial',
                'slug' => 'signature-facial',
                'category' => 'Face',
                'excerpt' => 'A bespoke facial that resets tired skin with lymphatic massage, gentle exfoliation and medical-grade hydration.',
                'description' => "Our signature ritual begins with a skin analysis and a slow, sculpting massage of the face, neck and décolletage. We then layer a custom blend of enzymes, hydrating actives and LED light to restore clarity and calm.\n\nExpect a visible lift, softer texture and a complexion that looks rested rather than treated. No downtime.",
                'image' => '/images/t-facial.jpg',
                'price' => '¥28,000',
                'duration' => '75 min',
                'sort_order' => 1,
            ],
            [
                'title' => 'Skin Rejuvenation',
                'slug' => 'skin-rejuvenation',
                'category' => 'Skin',
                'excerpt' => 'Medical-grade resurfacing with personalised energy settings for texture, pigmentation and pores.',
                'description' => "A considered programme for uneven tone, fine lines and enlarged pores. Depending on your skin, we combine fractional radiofrequency, gentle chemical resurfacing and supportive at-home care.\n\nA course of three to five sessions is usually recommended, spaced four weeks apart.",
                'image' => '/images/t-skin.jpg',
                'price' => '¥42,000',
                'duration' => '60 min',
                'sort_order' => 2,
            ],
            [
                'title' => 'Injectables & Fillers',
                'slug' => 'injectables-and-fillers',
                'category' => 'Injectables',
                'excerpt' => 'Conservative, physician-led injectables to soften expression and restore volume with natural movement.',
                'description' => "Wrinkle relaxants and hyaluronic acid fillers can refresh without changing the way you look. Our physicians work in small, measured amounts, prioritising expression and facial harmony.\n\nEvery plan starts with a full facial assessment and a clear conversation about what we would — and would not — recommend.",
                'image' => '/images/t-inject.jpg',
                'price' => '¥55,000',
                'duration' => '30–45 min',
                'sort_order' => 3,
            ],
            [
                'title' => 'Body & Contour',
                'slug' => 'body-and-contour',
                'category' => 'Body',
                'excerpt' => 'Non-surgical contouring and lymphatic therapies that refine silhouette and support recovery.',
                'description' => "A calm, methodical approach to body shape. We combine focused ultrasound, radiofrequency and manual lymphatic drainage to address stubborn areas and improve skin quality.\n\nSessions are comfortable, require no anaesthesia and fit easily into a normal day.",
                'image' => '/images/t-body.jpg',
                'price' => '¥48,000',
                'duration' => '60–90 min',
                'sort_order' => 4,
            ],
            [
                'title' => 'Regenerative Medicine',
                'slug' => 'regenerative-medicine',
                'category' => 'Regenerative',
                'excerpt' => 'Biostimulation and regenerative protocols that improve skin quality from within.',
                'description' => "For skin that needs more than surface repair, we offer regenerative protocols including polynucleotides, platelet-rich plasma and biostimulatory treatments.\n\nThese are physician-planned programmes, tailored after a consultation and a review of your medical history.",
                'image' => '/images/t-regen.jpg',
                'price' => '¥68,000',
                'duration' => '45–60 min',
                'sort_order' => 5,
            ],
            [
                'title' => 'IV Wellness',
                'slug' => 'iv-wellness',
                'category' => 'Wellness',
                'excerpt' => 'Vitamin and mineral infusions designed around energy, recovery and long-term wellbeing.',
                'description' => "A quiet hour for restoration. Our IV protocols support hydration, immunity and recovery, with formulations adjusted to your needs and lifestyle.\n\nA short medical screening is required before your first infusion.",
                'image' => '/images/t-wellness.jpg',
                'price' => '¥18,000',
                'duration' => '45 min',
                'sort_order' => 6,
            ],
        ];

        foreach ($treatments as $treatment) {
            Treatment::query()->updateOrCreate(['slug' => $treatment['slug']], $treatment);
        }

        $doctors = [
            [
                'name' => 'Dr. Aiko Tanaka',
                'role' => 'Founder & Medical Director',
                'credentials' => 'MD, PhD · Dermatology',
                'bio' => 'Aiko founded Lumière in 2014 after a decade in academic dermatology. She is known for an exceptionally light hand and a philosophy of restraint — treating the face as a whole, over time.',
                'image' => '/images/doctor-1.jpg',
                'sort_order' => 1,
            ],
            [
                'name' => 'Dr. Ren Sato',
                'role' => 'Aesthetic Physician',
                'credentials' => 'MD · Injectable Medicine',
                'bio' => 'Ren leads our injectable practice, with a particular focus on natural facial movement and conservative dosing. Patients value his honest, unhurried consultations.',
                'image' => '/images/doctor-2.jpg',
                'sort_order' => 2,
            ],
            [
                'name' => 'Dr. Haruka Mori',
                'role' => 'Regenerative Medicine',
                'credentials' => 'MD, MSc · Longevity',
                'bio' => 'Haruka bridges aesthetic medicine and whole-body wellbeing. Her programmes combine regenerative skin treatments with evidence-led longevity care.',
                'image' => '/images/doctor-3.jpg',
                'sort_order' => 3,
            ],
        ];

        foreach ($doctors as $doctor) {
            Doctor::query()->updateOrCreate(['name' => $doctor['name']], $doctor);
        }

        $testimonials = [
            [
                'name' => 'M. K.',
                'treatment' => 'Signature Facial',
                'quote' => 'I left looking like I had slept for a week. Nobody could tell what I had done — only that something was different.',
                'rating' => 5,
                'sort_order' => 1,
            ],
            [
                'name' => 'S. L.',
                'treatment' => 'Injectables',
                'quote' => 'Dr. Sato told me not to do two of the things I came in for. That honesty is why I have stayed for four years.',
                'rating' => 5,
                'sort_order' => 2,
            ],
            [
                'name' => 'A. T.',
                'treatment' => 'Skin Rejuvenation',
                'quote' => 'The clinic feels like a private apartment — quiet, warm, unhurried. My skin has never been calmer.',
                'rating' => 5,
                'sort_order' => 3,
            ],
            [
                'name' => 'J. R.',
                'treatment' => 'IV Wellness',
                'quote' => 'I fly in for work every month and make this my first stop. It is the only hour of my trip that feels entirely mine.',
                'rating' => 5,
                'sort_order' => 4,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::query()->updateOrCreate(
                ['name' => $testimonial['name'], 'quote' => $testimonial['quote']],
                $testimonial,
            );
        }

        $faqs = [
            [
                'question' => 'Do I need a consultation before treatment?',
                'answer' => 'Yes. Every new patient begins with a consultation so our physicians can review your medical history and design a plan that is right for you. Some treatments can be performed the same day.',
                'sort_order' => 1,
            ],
            [
                'question' => 'How do I book an appointment?',
                'answer' => 'Use the booking form on our contact page, call +81 3 5555 0142, or email concierge@lumiere-clinic.jp. Our concierge replies within one business day.',
                'sort_order' => 2,
            ],
            [
                'question' => 'Do you offer English-language consultations?',
                'answer' => 'Yes. Our physicians and concierge consult in English and Japanese, and we regularly care for international patients.',
                'sort_order' => 3,
            ],
            [
                'question' => 'What is your cancellation policy?',
                'answer' => 'We ask for at least 48 hours notice to change or cancel an appointment. Later cancellations may incur a fee, which is explained before booking.',
                'sort_order' => 4,
            ],
            [
                'question' => 'Is there downtime after treatments?',
                'answer' => 'Most of our facial and wellness treatments have little to no downtime. Resurfacing and injectable treatments may cause temporary redness or swelling; your physician will explain what to expect.',
                'sort_order' => 5,
            ],
            [
                'question' => 'Where is the clinic?',
                'answer' => 'We are on the fifth floor of 6-4-8 Ginza, Chuo-ku, Tokyo — three minutes from Ginza Station, Exit A5. Please take the elevator to the fifth floor.',
                'sort_order' => 6,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::query()->updateOrCreate(['question' => $faq['question']], $faq);
        }
    }
}
