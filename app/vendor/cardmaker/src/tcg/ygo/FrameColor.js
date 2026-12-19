define([], function FrameColor() {
    return {
        filter: function(layout, pendulum) {
            if (pendulum) return null;
            // Spell print sample E: rotate first, then brighten at native saturation.
            if (layout === "Spell") return "hue-rotate(-12deg) brightness(1.15)";
            if (layout === "Trap") return "saturate(1.35)";
            if (layout === "Synchro") return "brightness(0.969)";
            return null;
        },
        // Colored background only. Keep the outer stone border, artwork border
        // and description panel untouched. Coordinates use the Nexus canvas.
        regions: [[14,14,393,91], [14,105,28,349], [380,105,27,349],
                  [42,440,338,14], [14,454,8,131], [399,454,8,131], [14,585,393,15]]
    };
});
