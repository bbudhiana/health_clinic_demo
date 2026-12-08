<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Testimonial;
use App\Models\Treatment;
use App\Support\Content;
use Inertia\Inertia;
use Inertia\Response;

class SiteController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('home', [
            'content' => Content::all(),
            'treatments' => Treatment::query()->active()->ordered()->get(),
            'doctors' => Doctor::query()->active()->ordered()->get(),
            'testimonials' => Testimonial::query()->active()->ordered()->get(),
            'faqs' => Faq::query()->active()->ordered()->get(),
        ]);
    }

    public function treatments(): Response
    {
        return Inertia::render('treatments/index', [
            'content' => Content::all(),
            'treatments' => Treatment::query()->active()->ordered()->get(),
        ]);
    }

    public function treatment(Treatment $treatment): Response
    {
        abort_unless($treatment->is_active, 404);

        return Inertia::render('treatments/show', [
            'content' => Content::all(),
            'treatment' => $treatment,
            'related' => Treatment::query()
                ->active()
                ->where('id', '!=', $treatment->id)
                ->where('category', $treatment->category)
                ->ordered()
                ->limit(3)
                ->get(),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('about', [
            'content' => Content::all(),
            'doctors' => Doctor::query()->active()->ordered()->get(),
            'testimonials' => Testimonial::query()->active()->ordered()->get(),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('contact', [
            'content' => Content::all(),
            'treatments' => Treatment::query()->active()->ordered()->get(),
        ]);
    }
}
