/**
 * ==========================================================================
 * NEXORA AI - Interactive Sandbox & Telemetry Simulator Engine
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initLiveSandbox();
  initWorkflowSimulator();
  initTelemetryCounters();
});

/**
 * Interactive Live Demo Sandbox inside Modal & Showcase
 */
function initLiveSandbox() {
  const sandboxInput = document.querySelector('.sandbox-input');
  const sandboxRunBtn = document.querySelector('.sandbox-run-btn');
  const sandboxOutput = document.querySelector('.sandbox-steps-output');
  const presetChips = document.querySelectorAll('.prompt-preset-chip');

  if (!sandboxInput || !sandboxRunBtn || !sandboxOutput) return;

  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      sandboxInput.value = chip.getAttribute('data-prompt') || chip.textContent.trim();
      sandboxInput.focus();
    });
  });

  const simulateAiExecution = (promptText) => {
    sandboxRunBtn.disabled = true;
    sandboxRunBtn.innerHTML = `<span>Synthesizing...</span>`;
    sandboxOutput.innerHTML = `
      <div class="sandbox-step-item in-progress">
        <div class="step-spinner"></div>
        <div class="step-text">Ingesting prompt & context: "${promptText}"</div>
      </div>
    `;

    const steps = [
      { delay: 600, text: 'Analyzing task priorities & dependencies across team streams' },
      { delay: 1200, text: 'Detecting schedule collisions & auto-reserving 2.5h Deep Work' },
      { delay: 1800, text: 'Synthesizing automated trigger: Webhook -> Notion Backlog -> Slack Brief' },
      { delay: 2400, text: '✨ Workflow pipeline successfully compiled & deployed to sandbox.' }
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        const stepEl = document.createElement('div');
        const isLast = index === steps.length - 1;
        stepEl.className = `sandbox-step-item ${isLast ? 'completed final' : 'completed'}`;
        stepEl.innerHTML = `
          <div class="step-icon">${isLast ? '✨' : '✓'}</div>
          <div class="step-text">${step.text}</div>
        `;
        sandboxOutput.appendChild(stepEl);

        if (isLast) {
          sandboxRunBtn.disabled = false;
          sandboxRunBtn.innerHTML = `<span>Execute Pipeline</span>`;
          if (window.showToast) {
            window.showToast('Simulated AI Workflow Ready', 'check-circle');
          }
        }
      }, step.delay);
    });
  };

  sandboxRunBtn.addEventListener('click', () => {
    const val = sandboxInput.value.trim() || 'Auto-balance sprint tasks & compress weekly standups';
    simulateAiExecution(val);
  });
}

/**
 * Interactive Workflow Canvas Node Simulator (Showcase Tab 2)
 */
function initWorkflowSimulator() {
  const triggerBtn = document.querySelector('.test-workflow-trigger-btn');
  const nodeStatusText = document.querySelector('.workflow-status-feedback');

  if (!triggerBtn || !nodeStatusText) return;

  triggerBtn.addEventListener('click', () => {
    triggerBtn.disabled = true;
    nodeStatusText.textContent = '⚡ Simulating node execution: Webhook received...';
    nodeStatusText.style.color = 'var(--accent-cyan-light)';

    setTimeout(() => {
      nodeStatusText.textContent = '🔄 Evaluating rule: Priority == "Urgent" && Assignee == "Engineering"...';
      nodeStatusText.style.color = 'var(--accent-purple-light)';
    }, 800);

    setTimeout(() => {
      nodeStatusText.textContent = '✅ Action executed: Dispatched deep work block & Slack notification!';
      nodeStatusText.style.color = 'var(--accent-emerald)';
      triggerBtn.disabled = false;
      if (window.showToast) {
        window.showToast('Workflow Simulator: Test execution passed (0.24s)', 'zap');
      }
    }, 1800);
  });
}

/**
 * Simulated Telemetry Live Counter Ticker
 */
function initTelemetryCounters() {
  const counterElements = document.querySelectorAll('.live-counter');
  if (!counterElements.length) return;

  setInterval(() => {
    counterElements.forEach(el => {
      const base = parseFloat(el.getAttribute('data-base') || el.textContent);
      const variance = (Math.random() * 0.4 - 0.2);
      const newVal = (base + variance).toFixed(1);
      el.textContent = newVal;
    });
  }, 4000);
}
