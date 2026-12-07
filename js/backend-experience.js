(function() {
    var duration = document.getElementById('backend-experience-duration');
    if (!duration) return;

    var start = duration.getAttribute('data-start').split('-');
    var now = new Date();
    var currentMonth = now.getFullYear() * 12 + now.getMonth() + 1;
    var coveredUntil = Number(start[0]) * 12 + Number(start[1]);
    var periods = JSON.parse(duration.getAttribute('data-periods'));
    var months = 0;

    function monthIndex(value) {
        var parts = value.split('.');
        return Number(parts[0]) * 12 + Number(parts[1]);
    }

    // Completed jobs include their end month; the current month is not counted.
    // Sorted periods let us count overlapping employment months only once.
    periods.forEach(function(period) {
        var from = Math.max(monthIndex(period.start), coveredUntil);
        var until = period.end
            ? Math.min(monthIndex(period.end) + 1, currentMonth)
            : currentMonth;
        months += Math.max(0, until - from);
        coveredUntil = Math.max(coveredUntil, until);
    });

    duration.textContent = duration.getAttribute('data-template')
        .replace('%{years}', Math.floor(months / 12))
        .replace('%{months}', months % 12);
})();
