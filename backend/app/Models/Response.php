<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Response extends Model
{
    public $guarded = [];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function answer() {
        return $this->hasMany(Answer::class);
    }

    public function form() {
        return $this->belongsTo(Form::class);
    }

}
