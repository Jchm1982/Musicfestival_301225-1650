import {src,dest,watch} from 'gulp'
import * as dartSass from 'sass'
import gulpSass from 'gulp-sass'

const sass = gulpSass(dartSass);

export function css(done){
   src('src/scss/app.scss') //Identificar el archivo .scss a compilar
      .pipe(sass()) //Compilarlo
   .pipe(dest('build/css')) //Almacenarlo en el disco duro
   done()
}

export function dev(){
   watch('src/scss/app.scss', css)
}