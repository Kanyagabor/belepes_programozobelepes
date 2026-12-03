import { useState } from "react";

export default function Program(){

const [formdata,setFormData]= useState({
    username:'',
    password:'',
    skill:false,
    fruit:'',

})

    return(
    <>
        <div class="form-container">
            <form action="#" method="post">

                <fieldset>
                    <legend>Login</legend>
                    <label class="label-block" for="username">Username*</label>
                    <input type="text" id="username" name="username" />

                    <label class="label-block" for="password">Password*</label>
                    <input type="password" id="password" name="password" />
                </fieldset>

                <fieldset>
                    <legend>Gender*</legend>
                    <div class="inline-group">
                        <label><input type="radio" name="gender" value="male" /> Male</label>
                        <label><input type="radio" name="gender" value="female" /> Female</label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Programming Skill</legend>
                    <div class="inline-group">
                        <label><input type="checkbox" name="skill" value="java" /> Java</label>
                        <label><input type="checkbox" name="skill" value="cpp" /> C++</label>
                        <label><input type="checkbox" name="skill" value="csharp" /> C#</label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Fruit</legend>
                    <label for="fruit">Choose a fruit: </label>
                    <select id="fruit" name="fruit">
                        <option value="apple">Apple</option>
                        <option value="banana" selected>Banana</option>
                        <option value="orange">Orange</option>
                    </select>
                </fieldset>

                <textarea name="comment" placeholder="Enter your comment here"></textarea>

                <div class="button-group">
                    <input type="submit" value="SEND" />
                    <input type="reset" value="RESET" />
                </div>

            </form>
        </div>
    </>
    )
}