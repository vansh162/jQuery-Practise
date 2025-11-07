$(document).ready(function () {
    $(".myimg").click(function () {
        $(this).css("display", "none")
    })
    $(".myimg123").click(function () {
        $(this).css("display", "none")
    })
    $(".fa-bars").click(function(){
        $(".sidebarmain").fadeToggle()
    })

})