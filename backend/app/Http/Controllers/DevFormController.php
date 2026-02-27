<?php

namespace App\Http\Controllers;

use App\Models\Form;
use Illuminate\Http\Request;

class DevFormController extends Controller
{
    public function store(Request $request)
    {
        $user = $request->user();

        $request->validate([
            "name" => "required",
            "slug" => [
                "required",
                "unique:forms,slug",
                "regex:/^[a-zA-Z0-9.-]+$/"
            ],
            "allowed_domains" => "array"
        ]);

        $form = Form::create([
            "name" => $request->name,
            "slug" => $request->slug,
            "description" => $request->description,
            "limit_one_response" => $request->limit_one_response == true ? 1 : 0,
            "creator_id" => $user->id
        ]);

        if ($request->allowed_domains) {
            foreach ($request->allowed_domains as $allowed_domain) {
                $form->allowedDomain()->create([
                    "domain" => $allowed_domain
                ]);
            }
        }

        return response()->json([
            "message" => "Create Form Success",
            "form" => $form
        ], 200);
    }

    public function getAll(Request $request)
    {
        $user = $request->user();

        $forms = Form::where("creator_id", $user->id)->get();

        return response()->json([
            "message" => "get all forms success",
            "forms" => $forms
        ], 200);
    }

    public function detail(Request $request, $slug)
    {
        $user = $request->user();

        $form = Form::with("allowedDomain")->where("slug", $slug)->first();

        if (!$form) {
            return response()->json([
                "message" => "form not found"
            ], 404);
        }

        $userDomain = explode("@", $user->email)[1];

        if (!$form->allowedDomain->pluck('domain')->contains($userDomain)) {
            return response()->json([
                "message" => "your domain is not allowed"
            ], 403);
        }

           

        return response()->json([
            "message" => "get form success",
            "form" => [
                "id" => $form->id,
                "name" => $form->name,
                "slug" => $form->slug,
                "description" => $form->description,
                "limit_one_response" => $form->limit_one_response,
                "creator_id" => $form->creator_id,
                "allowed_domain" => $form->allowedDomain->pluck("domain"),
                "question" => $form->question->select("id", "form_id", "name", "choice_type", "choice", "is_required")
            ]
        ]);
    }
}
