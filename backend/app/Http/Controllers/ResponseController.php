<?php

namespace App\Http\Controllers;

use App\Models\Answer;
use App\Models\Form;
use App\Models\Question;
use App\Models\Response;
use DateTime;
use Illuminate\Http\Request;

class ResponseController extends Controller
{
    public function submit(Request $request, $form_slug)
    {
        $user = $request->user();

        $request->validate([
            "answers" => "required|array"
        ]);



        $form = Form::with("question", "allowedDomain")->where("slug", $form_slug)->first();

        if (!$form->allowedDomain->pluck("domain")->contains(explode("@", $user->email)[1])) {
            return response()->json([
                "message" => "Forbidden access"
            ], 403);
        }

        if ($form->limit_one_response) {

            if (Response::where("form_id", $form->id)->where("user_id", $user->id)->first()) {
                return response()->json([
                    "message" => "You can not submit form twice"
                ], 422);
            }
        }

        $questionIds = $form->question->pluck("id")->toArray();



        $questionRequired = $form->question->where("is_required", 1)->pluck("id")->toArray();
        $requestId = collect($request->answers)->pluck("question_id")->toArray();

        $condition = array_diff($questionRequired, $requestId);
        if (empty($condition)) {
        } else {
            return response()->json([
                "message" => "question " . Question::where("id", $condition[0])->first()->name . " is required"
            ]);
        }

         $response = Response::create([
            "form_id" => $form->id,
            "user_id" => $user->id,
            "date" => now()
        ]);

        foreach ($request->answers as $key => $value) {



            if (in_array($value["question_id"], $questionIds)) {

                if (is_array($value["answer"])) {
                    Answer::create([
                        "response_id" => $response->id,
                        "question_id" => $value["question_id"],
                        "value" => implode(",", $value["answer"])
                    ]);
                } else {
                    Answer::create([
                        "response_id" => $response->id,
                        "question_id" => $value["question_id"],
                        "value" => $value["answer"]
                    ]);
                }
            }
        }

        return response()->json([
            "message" => "Submit Response success"
        ]);
    }

    public function getAllResponse(Request $request) {
        $user = $request->user();

        $responses = Response::with("form", "answer.question", "user")->where("user_id", $user->id)->get();

        return response()->json($responses, 200);
    }

    public function detailResponse(Request $request, $id) {
         $user = $request->user();

        $response = Response::with("form", "answer.question", "user")->where("user_id", $user->id)->where("id", $id)->first();

        return response()->json($response, 200);
    }
}
