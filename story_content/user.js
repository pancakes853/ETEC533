window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  // Get slider values from Storyline variables
var slider1 = GetPlayer().GetVar("Slider1");
var slider2 = GetPlayer().GetVar("Slider2");
var slider3 = GetPlayer().GetVar("Slider3");
var slider4 = GetPlayer().GetVar("Slider4");
var slider5 = GetPlayer().GetVar("Slider5");
var slider6 = GetPlayer().GetVar("Slider6");
var slider7 = GetPlayer().GetVar("Slider7");

// Multiply all slider values together
var result = slider1 * slider2 * slider3 * slider4 * slider5 * slider6 * slider7 / 100000000;

// Set the result to NumberOfCivs variable
GetPlayer().SetVar("NumberOfCivs", result);
}

window.Script2 = function()
{
  // Get slider values from Storyline variables
var slider1 = GetPlayer().GetVar("Slider1");
var slider2 = GetPlayer().GetVar("Slider2");
var slider3 = GetPlayer().GetVar("Slider3");
var slider4 = GetPlayer().GetVar("Slider4");
var slider5 = GetPlayer().GetVar("Slider5");
var slider6 = GetPlayer().GetVar("Slider6");
var slider7 = GetPlayer().GetVar("Slider7");

// Multiply all slider values together
var result = slider1 * slider2 * slider3 * slider4 * slider5 * slider6 * slider7;

// Set the result to NumberOfCivs variable
GetPlayer().SetVar("NumberOfCivs", result);
}

};
