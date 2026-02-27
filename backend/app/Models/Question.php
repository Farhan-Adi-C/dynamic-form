<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    public $guarded = [];

    public function form() {
        return $this->belongsTo(Form::class);
    }

    public function answer() {
        return $this->hasMany(Answer::class);
    }
}
