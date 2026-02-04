// Basketball Tutoring Calculator - uses jQuery for validation and calculation

(function () {
    const HOURLY_RATE = 25.00;

    $(document).ready(function () {
        var $hoursInput = $("#hours");
        var $hoursError = $("#hoursError");
        var $totalInput = $("#total");
        var $calculateBtn = $("#calculateBtn");

        function isValidPositiveNumber(value) {
            if (value === null || value === undefined || value === "") {
                return false;
            }
            var num = parseFloat(value);
            return !isNaN(num) && num > 0;
        }

        function showError(show) {
            if (show) {
                $hoursError.show();
            } else {
                $hoursError.hide();
            }
        }

        function formatCurrency(amount) {
            return "$" + amount.toFixed(2);
        }

        $calculateBtn.on("click", function () {
            var hoursValue = $.trim($hoursInput.val());
            showError(false);
            $totalInput.val("");

            if (!isValidPositiveNumber(hoursValue)) {
                showError(true);
                $totalInput.attr("placeholder", "Enter a valid number of hours first.");
                return;
            }

            var hours = parseFloat(hoursValue);
            var total = hours * HOURLY_RATE;
            $totalInput.val(formatCurrency(total));
        });

        $hoursInput.on("input", function () {
            showError(false);
        });
    });
})();
