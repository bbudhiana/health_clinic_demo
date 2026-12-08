<?php

use App\Models\Doctor;
use App\Models\Faq;
use App\Models\Testimonial;
use App\Models\Treatment;

return [
    'resources' => [
        'treatments' => [
            'label' => 'Treatments',
            'singular' => 'treatment',
            'model' => Treatment::class,
            'order' => 'sort_order',
            'list' => ['title', 'category', 'price', 'is_active', 'sort_order'],
            'fields' => [
                ['name' => 'title', 'label' => 'Treatment name', 'type' => 'text', 'rules' => 'required|string|max:255'],
                ['name' => 'slug', 'label' => 'URL slug', 'type' => 'text', 'help' => 'Leave empty to generate from the name.', 'rules' => 'nullable|string|max:255'],
                ['name' => 'category', 'label' => 'Category', 'type' => 'select', 'options' => ['Face', 'Skin', 'Injectables', 'Body', 'Regenerative', 'Wellness'], 'rules' => 'required|string|max:255'],
                ['name' => 'excerpt', 'label' => 'Short summary', 'type' => 'textarea', 'rules' => 'nullable|string|max:500'],
                ['name' => 'description', 'label' => 'Full description', 'type' => 'textarea', 'rules' => 'nullable|string|max:5000'],
                ['name' => 'image', 'label' => 'Image', 'type' => 'image'],
                ['name' => 'price', 'label' => 'Price from', 'type' => 'text', 'rules' => 'nullable|string|max:100'],
                ['name' => 'duration', 'label' => 'Duration', 'type' => 'text', 'rules' => 'nullable|string|max:100'],
                ['name' => 'sort_order', 'label' => 'Sort order', 'type' => 'number', 'rules' => 'nullable|integer|min:0'],
                ['name' => 'is_active', 'label' => 'Visible on website', 'type' => 'toggle'],
            ],
        ],
        'doctors' => [
            'label' => 'Physicians',
            'singular' => 'physician',
            'model' => Doctor::class,
            'order' => 'sort_order',
            'list' => ['name', 'role', 'is_active', 'sort_order'],
            'fields' => [
                ['name' => 'name', 'label' => 'Name', 'type' => 'text', 'rules' => 'required|string|max:255'],
                ['name' => 'role', 'label' => 'Role', 'type' => 'text', 'rules' => 'required|string|max:255'],
                ['name' => 'credentials', 'label' => 'Credentials', 'type' => 'text', 'rules' => 'nullable|string|max:255'],
                ['name' => 'bio', 'label' => 'Short biography', 'type' => 'textarea', 'rules' => 'nullable|string|max:2000'],
                ['name' => 'image', 'label' => 'Portrait', 'type' => 'image'],
                ['name' => 'sort_order', 'label' => 'Sort order', 'type' => 'number', 'rules' => 'nullable|integer|min:0'],
                ['name' => 'is_active', 'label' => 'Visible on website', 'type' => 'toggle'],
            ],
        ],
        'testimonials' => [
            'label' => 'Testimonials',
            'singular' => 'testimonial',
            'model' => Testimonial::class,
            'order' => 'sort_order',
            'list' => ['name', 'treatment', 'rating', 'is_active'],
            'fields' => [
                ['name' => 'name', 'label' => 'Patient name', 'type' => 'text', 'rules' => 'required|string|max:255'],
                ['name' => 'treatment', 'label' => 'Treatment', 'type' => 'text', 'rules' => 'nullable|string|max:255'],
                ['name' => 'quote', 'label' => 'Quote', 'type' => 'textarea', 'rules' => 'required|string|max:2000'],
                ['name' => 'rating', 'label' => 'Rating (1-5)', 'type' => 'number', 'rules' => 'nullable|integer|min:1|max:5'],
                ['name' => 'image', 'label' => 'Portrait (optional)', 'type' => 'image'],
                ['name' => 'sort_order', 'label' => 'Sort order', 'type' => 'number', 'rules' => 'nullable|integer|min:0'],
                ['name' => 'is_active', 'label' => 'Visible on website', 'type' => 'toggle'],
            ],
        ],
        'faqs' => [
            'label' => 'FAQs',
            'singular' => 'FAQ',
            'model' => Faq::class,
            'order' => 'sort_order',
            'list' => ['question', 'is_active', 'sort_order'],
            'fields' => [
                ['name' => 'question', 'label' => 'Question', 'type' => 'text', 'rules' => 'required|string|max:255'],
                ['name' => 'answer', 'label' => 'Answer', 'type' => 'textarea', 'rules' => 'required|string|max:3000'],
                ['name' => 'sort_order', 'label' => 'Sort order', 'type' => 'number', 'rules' => 'nullable|integer|min:0'],
                ['name' => 'is_active', 'label' => 'Visible on website', 'type' => 'toggle'],
            ],
        ],
    ],
];
