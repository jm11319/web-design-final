$(document).ready( function(){

    // FILTER BUTTONS
    // One function does the work; each button just tells it which projects to show
    function showProjects(category, button){
        $(".project").hide();
        $(category).fadeIn(600);
        $(".filters button").removeClass("active");
        $(button).addClass("active");
    }

    $("#allBTN").click( function(){
        showProjects(".project", "#allBTN");
    });

    $("#htmlBTN").click( function(){
        showProjects(".html", "#htmlBTN");
    });

    $("#layoutBTN").click( function(){
        showProjects(".layout", "#layoutBTN");
    });

    $("#jsBTN").click( function(){
        showProjects(".interactive", "#jsBTN");
    });


    // LIGHTBOX
    // Puts the full screenshot and its title in the lightbox, then shows it
    function openLightbox(file, title){
        $("#lb_content").html("<img src='images/" + file + "' alt='Full screenshot of " + title + "'><p>" + title + "</p>");
        $("#lightbox").css("display", "flex");
    }

    $("#zoom1").click( function(){
        openLightbox("hw1.jpg", "My First Personal Site");
    });

    $("#zoom2").click( function(){
        openLightbox("css.jpg", "Styled Personal Site");
    });

    $("#zoom3").click( function(){
        openLightbox("figma.jpg", "Makeup Site in Figma");
    });

    $("#zoom4").click( function(){
        openLightbox("interest.jpg", "Makeup Interest Site");
    });

    $("#zoom5").click( function(){
        openLightbox("cause.jpg", "Small Shop Cause Site");
    });

    $("#zoom6").click( function(){
        openLightbox("jquery.jpg", "Small Shop, Interactive");
    });

    $("#lb_close").click( function(){
        $("#lightbox").css("display", "none");
    });

});
