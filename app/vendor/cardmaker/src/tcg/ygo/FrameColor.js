define([], function FrameColor() {
    // Spell and Synchro retain their digital brightness calibration.
    var brightness = { Spell: 0.958, Synchro: 0.969 };
    return {
        filter: function(layout, pendulum) {
            // Print calibration on the original Trap frame at 100% brightness.
            if (!pendulum && layout === "Trap") return "saturate(1.35)";
            return !pendulum && brightness[layout] ? "brightness(" + brightness[layout] + ")" : null;
        },
        // Colored background only. Keep the outer stone border, artwork border
        // and description panel untouched. Coordinates use the Nexus canvas.
        regions: [[14,14,393,91], [14,105,28,349], [380,105,27,349],
                  [42,440,338,14], [14,454,8,131], [399,454,8,131], [14,585,393,15]]
    };
});
