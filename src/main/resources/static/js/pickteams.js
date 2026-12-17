/*!
* Start Bootstrap - Modern Business v5.0.6 (https://startbootstrap.com/template-overviews/modern-business)
* Copyright 2013-2022 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-modern-business/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

$(document).ready(function() {

    // class TeamDto {
    //     constructor(name, team, score) {
    //         this.name = name;
    //         this.team = team;
    //         this.score = score;
    //     }
    // }

    $( function() {

        let dragged = null;
        /*<![CDATA[*/
        // var teamsModel = [[${wrapper.teams}]]{};
        /*]]>*/

        let playerBox = $(".playerPanel");
        console.log(playerBox);

        $( ".drag-player" ).draggable({
            cursor: 'move',
            revert: 'invalid',
            revertDuration: 200,
            snap: '.drop-player',
            snapMode: 'inner',
            connectToSortable: '.row',
            helper: 'clone',

            start: function (event, ui){
                console.log("started dragging    ui = "+ui.value);
                $(this).addClass('dragging');
                // dragged = $(this);

            },
            // drag: function (event, ui){
            //     // alert("i am started    ui = "+ui.value);
            //     $(this).addClass('dragging');
            //
            // },
            stop: function (event, ui){
                $(this).toggleClass('dropped',400,'dragging');
                // $(this).addClass('dropped');
            }
        });

        $( ".drop-player" ).droppable({
            accept: ".drag-player",
            drop: function( event, ui ) {
                ui.draggable.css('background-color','#9ecba7'); /* light green */
                if( $(this).children('.drag-player').length > 0){
                    console.log('TARGET CONTAINS ELEMENTS');
                    ui.draggable.draggable('option', 'revert',true);
                    ui.draggable.css('background-color','#aaaaaa');  /* gray */
                    return false;

                }
                $(this).css('background-color','#9ecba7');
                let dragid = '#'+ui.draggable.attr('id');
                let playerText = ui.draggable.html();
                $(this).html(playerText);       //sets player name in drop target
                let dropid = event.target.id;
                console.log("dragid: "+dragid);
                console.log("playerText: "+playerText);
                console.log("dropid: "+dropid);

                let button = $( "#b"+dropid);
                button.css('visibility','visible');     //make reset button visible
                // debugger;
                var playertotal = ui.draggable.data('total');
                let team = '#'+$(this).parent().parent().attr('id');
                console.log('team: '+team);
                let idx = team.substring(2) -1;
                let teamObj = teamsModel[idx];
                let teamObj2 = $(team);

                console.log('idx: '+idx);
                // console.log('idx1: '+idx1);
                // console.log('teamObj: '+teamObj);
                // console.log('teamDiv: '+teamDiv);
                let teamscore = $(this).parent().parent().data('score');

                $(this).parent().parent().data('score', playertotal + teamscore);
                $(this).parent().parent().children().slice(3).html(playertotal + teamscore);  //set team value on display


                console.log('model obj: '+ JSON.stringify(teamObj));
                teamObj.score = playertotal + teamscore;
                teamObj.team.push(playerText);
                console.log('model obj: '+ JSON.stringify(teamObj));
                console.log('model obj2: '+ JSON.stringify(teamObj2));
                $(this).parent().parent().children().slice(4).val(teamObj.name);    //set name value
                $(this).parent().parent().children().slice(5).val(teamObj.team);    //set team value
                $(this).parent().parent().children().slice(6).val(teamObj.score);   //set score value
                console.log(JSON.stringify(teamsModel));

                ui.draggable.addClass("dropped-clone");

                ui.helper.hide();
                $(this).append(ui.helper.clone());
                ui.draggable.hide();  //hides element in panel
                // var cloneList = $(".dropped-clone");
                // console.log('cloneList : '+cloneList);
            }
        });
    });

    $("#event-pickteams-form").validate(
        {
            rules: {
                teams: {required: true}
            },
            messages: {
                teams: {required: "Team should not be empty."}
            },
            submitHandler: function (form) {
                // return false;
                form.submit();
            }
        });
    $(document).on("click",".reset-player", function(event, ui){

        console.log("reset player CLICKED");
        console.log("event"+ event+"    ui:"+ui);
        //get team
        let teamId = $(this).parent().parent().parent().attr('id');
        console.log('teamId: '+teamId);
        let teamWrapper = $('#'+teamId).children(1).children();
        console.log(teamWrapper);
        let idx = teamId.substring(1) -1;
        let teamObj = teamsModel[idx];
        console.log(' teamObj:' +JSON.stringify(teamObj));


        let buttonId = $(this).parent().attr('id');
        console.log('buttonId: '+buttonId);
        let button = $("#"+buttonId);
        button.css('visibility','hidden');
        let playerId = buttonId.replace('b','');
        console.log('playerId: '+playerId);
        let pos = playerId.includes('a') ? 1 : 2;
        let playerObj =  $('#'+playerId);
        let playerInfo =playerObj.text();
        let playerHtml =playerObj.html();
        let playerFull = playerInfo.substring(0,playerInfo.indexOf(')')+1);
        let playerText = playerInfo.split("  ",1);
        let playerName = playerText[0];
        let playerScore =  playerInfo.substring(playerInfo.indexOf('(')+1,playerInfo.indexOf(')')).trim();
        console.log('text : '+ playerInfo);
        console.log('html : '+ playerHtml);
        console.log('full : '+ playerFull);
        console.log('name : '+ playerName+"    score: "+playerScore);

        let playerIdx = teamObj.team.indexOf(playerFull);
        teamObj.team.splice(playerIdx,1);
        let teamScore = $(this).parent().parent().parent().data('score');
        teamObj.score = teamScore - playerScore;
        $(this).parent().parent().parent().data('score', teamScore - playerScore);
        console.log(' teamObj:' +JSON.stringify(teamObj));
        $(this).parent().parent().parent().children().slice(3).html(teamObj.score);
        playerObj.html('player '+ pos +' drop');
        playerObj.css('background-color','#ffffff');

        var cloneList = $(".dropped-clone");
        console.log('cloneList : '+cloneList.toString());
        let resetObj = cloneList.filter(function() {
            return this.innerHTML.trim().includes(playerFull.trim());
        });
        if(resetObj.length > 0){
            let obj = $("#"+resetObj.attr('id'));
            console.log('obj: '+obj);
            obj.show();
            obj.removeClass("dropped-clone");
            obj.css('background-color','#aaaaaa');  /* gray */
        }
    });

});


