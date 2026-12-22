(function () {
    window.finishAfterSpin = function () {
        const modalMilestone = document.getElementById('modal-milestone');
        if (modalMilestone) modalMilestone.classList.add('hidden');

        if (typeof stopAllCanvasLoops === 'function') stopAllCanvasLoops();
        if (typeof stopGameTimer === 'function') stopGameTimer();
        if (typeof closeModal === 'function') closeModal();

        totalScore = 0;
        lastMilestoneTriggered = 0;
        rank1PrizeClaimed = false;
        const scoreEl = document.getElementById('total-score');
        if (scoreEl) scoreEl.innerText = '0';

        levelProgress = {};
        if (typeof saveLevelProgress === 'function') saveLevelProgress();
        currentGame = '';
        currentLevel = 'mudah';
        currentQuestionIdx = 0;
        isProcessing = false;

        if (typeof fetchSpreadsheetTopScore === 'function') fetchSpreadsheetTopScore();

        document.getElementById('screen-login')?.classList.add('hidden');
        document.getElementById('screen-level-select')?.classList.add('hidden');
        document.getElementById('screen-gameplay')?.classList.add('hidden');
        document.getElementById('btn-home')?.classList.add('hidden');
        document.getElementById('screen-main-menu')?.classList.remove('hidden');

        if (typeof playSound === 'function') playSound('click');
    };
})();