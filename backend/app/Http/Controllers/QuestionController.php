<?php

namespace App\Http\Controllers;

use App\Models\Form;
use App\Models\Question;
use Illuminate\Http\Request;

class QuestionController extends Controller
{
    public function store(Request $request, $slug) {
        $user = $request->user();

        $form = Form::where("slug", $slug)->first();

        $request->validate([
            "name" => "required",
            "choice_type" => "required|in:short_answer,paragraph,date,time,multiple choice,dropdown,checkboxes",
            "choice" => "required_if:choice_type,multiple choice,dropdown,checkboxes|array",
            "choice*" => "string"

        ]);

        if($form->creator_id !== $user->id) {
            return response(403);
        }

        $choiceString = null;
       if($request->choice) {
        $choiceString = implode(",", $request->choice);
       }
        $question = Question::create([
            "name" => $request->name,
            "choice_type" => $request->choice_type,
            "is_required" => $request->is_required ? 1 : 0,
            "choice" => $choiceString,
            "form_id" => $form->id
        ]);

        return response()->json([
            "message" => "Add question success",
            "question" => $question
        ], 200);
    }

    public function remove(Request $request, $form_slug, $question_id) {
        $user = $request->user();

        $form = Form::where("slug", $form_slug)->first();
       $question = Question::where("id", $question_id)->where("form_id", $form->id)->first();

       if(!$form) {
            return response()->json([
                "message" => "form not found"
            ], 404);
        }

         if($form->creator_id !== $user->id) {
        return response()->json([
                "message" => "Forbidden Access"
            ], 403);
       }


       if(!$question) {
         return response()->json([
                "message" => "question not found"
            ], 404);
       }


        Question::where("id", $question_id)->where("form_id", $form->id)->delete();

        return response()->json([
            "message" => "Remove question success"
        ]);


    }
}
