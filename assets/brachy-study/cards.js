(async () => {
  const select = document.getElementById("brachy-topic");
  const panel = document.getElementById("flashcards");
  try {
    const response = await fetch("/assets/brachy-study/topics.json");
    if (!response.ok) throw new Error();
    const topics = await response.json();
    for (const topic of topics) select.add(new Option(topic.title, topic.slug));
    function showTopic() {
      const topic = topics.find(item => "#" + item.slug === location.hash) || topics[0];
      select.value = topic.slug;
      flashcards = topic.cards;
      currentCard = 0;
      showingAnswer = false;
      renderFlashcard("flashcards");
    }
    select.onchange = () => { history.replaceState(null, "", "#" + select.value); showTopic(); };
    window.addEventListener("hashchange", showTopic);
    showTopic();
  } catch { panel.textContent = "Could not load the brachytherapy flashcards. Reload to try again."; }
})();
