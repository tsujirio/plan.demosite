$(function () {
  const PLAN_PRICES = {
    light: 160000,
    standard: 280000,
    premium: 600000,
  };

  const ADDITIONAL_WEBINAR_PRICES = {
    light: 40000,
    standard: 70000,
    premium: 150000,
  };

  function fmt(n) {
    return "¥" + n.toLocaleString();
  }

  function updateDescription(plan) {
    const descs = {
      light: "ライトプラン：コストを抑えて始めたい方向け。",
      standard: "スタンダードプラン：バランス良く利用したい方向け。",
      premium: "プレミアムプラン：機能もサポートもすべて充実。",
    };
    $("#planDescription").text(descs[plan]);
    $("body").removeClass("light-plan standard-plan premium-plan").addClass(plan + "-plan");
  }

  function updateEstimate() {
    const users = Number($("#usersNumber").val());
    const plan = $("input[name='plan']:checked").val();

    const baseWebinars = 4;
    const totalWebinars = users + baseWebinars;
    const licensePrice = PLAN_PRICES[plan];
    const additionalWebinarCost = ADDITIONAL_WEBINAR_PRICES[plan] * users;
    let optionPerEvent = 0;
    $(".option-monthly:checked").each(function () {
      optionPerEvent += Number($(this).data("price"));
    });
    const optionsTotal = optionPerEvent * totalWebinars;

    let onetimeTotal = 0;
    $(".option-onetime:checked").each(function () {
      onetimeTotal += Number($(this).data("price"));
    });

    const annualTotal = licensePrice + additionalWebinarCost + optionsTotal + onetimeTotal;

    $("#usersCount").text(users + "回");
    $("#licensePrice").text(fmt(licensePrice));
    $("#additionalWebinarCost").text(fmt(additionalWebinarCost));
    $("#optionsMonthly").text(fmt(optionPerEvent)); // 1回分のオプション合計を表示
    $("#optionsOnetime").text(fmt(onetimeTotal));
    $("#totalWebinars").text(totalWebinars + "回");
    $("#annualTotal").text(fmt(annualTotal));

    $("#result").removeClass("hidden");
  }

  // イベント設定
  $("#usersRange").on("input", function () {
    $("#usersNumber").val($(this).val());
  });

  $("#usersNumber").on("input", function () {
    $("#usersRange").val($(this).val());
  });

  $("input[name='plan']").on("change", function () {
    updateDescription($(this).val());
  });

  $("#estimateBtn").on("click", function () {
    updateEstimate();
    $("html, body").animate({ scrollTop: $("#result").offset().top }, 400);
  });

  updateDescription("light");
});
