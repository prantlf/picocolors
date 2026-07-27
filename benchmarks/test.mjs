import picocolors from "../picocolors.js"
import * as yoctocolors from "yoctocolors"

let out

out =
  picocolors.bgRed(picocolors.black(" ERROR ")) +
  picocolors.red(
    " Add plugin " +
      picocolors.bgYellow("name") +
      " to use time limit"
  )
console.log(out)

out =
  yoctocolors.bgRed(yoctocolors.black(" ERROR ")) +
  yoctocolors.red(
    " Add plugin " +
      picocolors.bgYellow("name") +
      " to use time limit"
  )
console.log(out)
