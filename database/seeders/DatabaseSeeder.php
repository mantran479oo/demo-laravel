<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Nwidart\Modules\Facades\Module;
use Illuminate\Support\Facades\File;

class DatabaseSeeder extends Seeder
{
    /**
     * @var array
     */
    protected $files = [];

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $modules = Module::all();
        foreach ($modules as $module) {
            $seederPath = "Modules/{$module->getName()}/Database/Seeders";
            if (File::exists($seederPath)) {
               $this->getFileSeeder(File::allFiles($seederPath), $module);
            }
        }
        $this->call($this->files);
    }

    /**
     * @param $path
     * @param $module
     * @return $this
     */
    private function getFileSeeder($path, $module)
    {
       if (!empty($path)){
           foreach ($path as $file){
               $fileName =  pathinfo($file->getFilename(), PATHINFO_FILENAME);
               $this->files[] = "Modules\\{$module->getName()}\\Database\\Seeders\\{$fileName}";
           }
       }
       return $this;
    }
}
