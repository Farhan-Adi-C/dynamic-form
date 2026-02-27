<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Form extends Model
{
    public $guarded = [];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function allowedDomain() {
        return $this->hasMany(AllowedDomain::class);
    }

    public function question() {
        return $this->hasMany(Question::class);
    }

    public function response() {
        return $this->hasMany(Response::class);
    }
}
