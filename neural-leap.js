(() => {
  const CONFIG = {
    width: 960,
    height: 540,
    worldWidth: 3360,
    groundY: 462,
    duration: 60,
    targetShards: 8,
    fixedStep: 1 / 120,
    maxFrameDelta: 0.2,
    cameraFollow: 6,
    messageDuration: 2.4,
    player: {
      startX: 78,
      width: 28,
      height: 42,
      speed: 270,
      gravity: 1550,
      maxFallSpeed: 960,
      jumpForce: 590,
      doubleJumpForce: 535,
      coyoteTime: 0.1,
      jumpBuffer: 0.11,
      startingLives: 1,
      invulnerability: 1.5,
      restartDelay: 1.1, // seconds before a new run after being caught or falling
      checkpointXs: [78, 880, 1710, 2540],
    },
    platforms: [
      { x: 235, y: 380, width: 125, height: 15, type: "moving", axis: "x", min: 165, max: 245, speed: 78 },
      { x: 447, y: 338, width: 125, height: 15, type: "moving", axis: "y", min: 322, max: 376, speed: 60 },
      { x: 737, y: 380, width: 125, height: 15, type: "moving", axis: "y", min: 350, max: 398, speed: 64 },
      { x: 970, y: 342, width: 176, height: 15, type: "crumbling" },
      { x: 1235, y: 380, width: 125, height: 15, type: "moving", axis: "x", min: 1210, max: 1290, speed: 88 },
      { x: 1480, y: 330, width: 180, height: 15, type: "crumbling" },
      { x: 1802, y: 382, width: 125, height: 15, type: "moving", axis: "y", min: 354, max: 400, speed: 72 },
      { x: 2070, y: 340, width: 125, height: 15, type: "moving", axis: "x", min: 2015, max: 2155, speed: 84 },
      { x: 2382, y: 380, width: 125, height: 15, type: "moving", axis: "x", min: 2367, max: 2452, speed: 82 },
      { x: 2640, y: 330, width: 180, height: 15, type: "crumbling" },
      { x: 2982, y: 380, width: 125, height: 15, type: "moving", axis: "y", min: 352, max: 400, speed: 66 },
    ],
    // Endless mode: sections are generated ahead forever. Set enabled to false for the
    // original run, which ends with a win after eight shards.
    endless: {
      enabled: true,
      shardTimeBonus: 8,
      slots: 9,
      slotWidth: 370,
      platformWidthMin: 115,
      platformWidthMax: 150,
      crumblingProbability: 0.3,
      horizontalProbability: 0.5,
      speedMin: 60,
      speedMax: 100,
      predatorsMax: 5,
      pixelsPerMeter: 30,
      pitBehind: 500,
      pitAhead: 1100,
    },
    // Unpredictable platform motion: each mover keeps re-rolling its speed and direction.
    platformMotion: {
      changeMin: 0.5,
      changeMax: 1.6,
      stallProbability: 0.18,
      reverseProbability: 0.45,
      speedFactorMin: 0.8,
      speedFactorMax: 2.4,
      acceleration: 700,
      dodgeProbability: 0.45,
      dodgeRange: 240,
      dodgeSpeedFactor: 3,
      dodgeDuration: 0.45,
    },
    // Random trick when the player jumps onto a moving platform. The rest of the time it behaves.
    trick: {
      dodgeProbability: 0.25, // darts away just before the landing
      slipProbability: 0.3, // shoots out from under the player just after landing
      slipDelayMin: 0.08,
      slipDelayMax: 0.35,
      triggerHeight: 130,
      speed: 680,
      returnSpeed: 130,
      distanceMin: 80,
      distanceMax: 220,
      holdDuration: 0.6,
      neighborGap: 34,
    },
    shards: [
      { x: 282, y: 334, label: "RAG", color: "#c4f36a" },
      { x: 505, y: 294, label: "API", color: "#79dce4" },
      { x: 797, y: 336, label: "DAS", color: "#b2a1ff" },
      { x: 1058, y: 298, label: "LLM", color: "#c4f36a" },
      { x: 1297, y: 336, label: "APP", color: "#79dce4" },
      { x: 1566, y: 286, label: "AI", color: "#b2a1ff" },
      { x: 2127, y: 296, label: "SHIP", color: "#c4f36a" },
      { x: 2730, y: 286, label: "ML", color: "#79dce4" },
    ],
    predator: {
      width: 34,
      height: 27,
      patrolSpeed: 46,
      dashSpeed: 430,
      telegraphDuration: 0.4,
      dashDuration: 1,
      recoveryDuration: 0.45,
      recoverySpeedFactor: 0.3,
      intervalMin: 1.4,
      intervalMax: 4,
      initialLeftProbability: 0.5,
      // Unpredictable behavior. Every attack still shows the "!" telegraph first.
      turnMin: 0.5,
      turnMax: 1.8,
      patrolSpeedFactorMin: 0.5,
      patrolSpeedFactorMax: 2.2,
      dashSpeedFactorMin: 0.8,
      dashSpeedFactorMax: 1.2,
      aimError: 70,
      feintProbability: 0.22,
      feintDelayMin: 0.2,
      feintDelayMax: 0.7,
      hopProbability: 0.35,
      hopForce: 320,
      hopGravity: 1550,
      chainProbability: 0.35,
      pitEdgeMargin: 4,
      locations: [
        { x: 640, min: 470, max: 940 },
        { x: 1630, min: 1330, max: 1890 },
        { x: 2470, min: 2200, max: 2740 },
      ],
    },
    pit: {
      width: 104,
      initialX: 790,
      intervalMin: 5,
      intervalMax: 8,
      warningDuration: 0.8,
      openingDuration: 0.25,
      startSafeWidth: 320,
      finishSafeWidth: 500,
      playerSafeMargin: 150,
      predatorSafeMargin: 92,
      locationAttempts: 120,
      minimumRelocationWidths: 1.8,
      warningShake: 3,
      warningShakeSpeed: 54,
    },
    crumble: {
      warningDuration: 0.6,
      transitionDuration: 0.24,
      hiddenDuration: 2.5,
      flickerSpeed: 22,
      breakingHalfProbability: 0.5,
    },
    shard: { pickupRadius: 28, bobHeight: 6, bobSpeed: 3.2, rotationSpeed: 0.9 },
    effects: { particleCount: 18, shakeDuration: 0.28, shakeAmplitude: 8, flashDuration: 0.14 },
    audio: {
      jump: [440, 0.08],
      collect: [880, 0.16],
      hit: [140, 0.28],
      win: [660, 0.32],
      attack: 0.015,
      peakGain: 0.09,
      pitchRise: 1.5,
      tail: 0.02,
    },
    skyline: { layerSpacing: [112, 78, 52], parallax: [0.09, 0.17, 0.28] },
    colors: {
      skyTop: "#081319",
      skyBottom: "#0b1418",
      cyan: "#79dce4",
      lime: "#c4f36a",
      pink: "#ff718b",
      text: "#eaf4f1",
      muted: "#8fa2a6",
    },
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const randomBetween = (min, max) => min + Math.random() * (max - min);

  const worldEnd = () => (CONFIG.endless.enabled ? Infinity : CONFIG.worldWidth);

  // Checkpoints repeat in every section.
  const checkpointAt = (index) => {
    const list = CONFIG.player.checkpointXs;
    return list[index % list.length] + Math.floor(index / list.length) * CONFIG.worldWidth;
  };

  // Section 0 is the hand-made level; later sections are random. Each slot holds one platform
  // that never leaves it, so neighbors cannot touch or squeeze the player.
  function createSection(index) {
    if (index === 0) {
      return {
        platforms: CONFIG.platforms,
        shards: CONFIG.shards,
        predators: CONFIG.predator.locations,
      };
    }
    const config = CONFIG.endless;
    const start = index * CONFIG.worldWidth;
    const platforms = Array.from({ length: config.slots }, (_, slot) => {
      const slotX = start + slot * config.slotWidth;
      const width = Math.round(randomBetween(config.platformWidthMin, config.platformWidthMax));
      const min = slotX + 30;
      const max = slotX + config.slotWidth - 30 - width;
      const base = { x: randomBetween(min, max), width, height: 15 };
      if (Math.random() < config.crumblingProbability) {
        return { ...base, y: randomBetween(326, 350), type: "crumbling" };
      }
      const speed = randomBetween(config.speedMin, config.speedMax);
      if (Math.random() < config.horizontalProbability) {
        return { ...base, y: randomBetween(335, 385), type: "moving", axis: "x", min, max, speed };
      }
      return { ...base, y: 375, type: "moving", axis: "y", min: randomBetween(330, 350), max: 398, speed };
    });

    const slots = platforms.map((_, slot) => slot);
    while (slots.length > CONFIG.targetShards) slots.splice(Math.floor(Math.random() * slots.length), 1);
    const shards = slots.map((slot, order) => {
      const platform = platforms[slot];
      const top = platform.axis === "y" ? platform.min : platform.y;
      const x = platform.axis === "x"
        ? (platform.min + platform.max + platform.width) / 2
        : platform.x + platform.width / 2;
      const { label, color } = CONFIG.shards[order % CONFIG.shards.length];
      return { x, y: top - 42, label, color };
    });

    const count = Math.min(config.predatorsMax, CONFIG.predator.locations.length + index - 1);
    const span = CONFIG.worldWidth / count;
    const predators = Array.from({ length: count }, (_, order) => {
      const min = start + order * span + 60;
      const max = start + (order + 1) * span - 60;
      return { x: (min + max) / 2, min, max };
    });
    return { platforms, shards, predators };
  }

  class Platform {
    constructor(data) {
      this.data = data;
      this.x = data.x;
      this.y = data.y;
      this.previousX = data.x;
      this.previousY = data.y;
      this.velocity = 0;
      this.targetVelocity = 0;
      this.motionTimer = 0;
      this.halves = data.type === "crumbling"
        ? [{ phase: "solid", timer: 0 }, { phase: "solid", timer: 0 }]
        : [];
      this.breakingHalf = -1;
      this.trick = null;
      this.trickRolled = false;
      this.slipTimer = 0;
    }

    reset() {
      this.x = this.data.x;
      this.y = this.data.y;
      this.previousX = this.x;
      this.previousY = this.y;
      this.velocity = 0;
      this.targetVelocity = 0;
      this.motionTimer = 0;
      this.halves.forEach((half) => {
        half.phase = "solid";
        half.timer = 0;
      });
      this.breakingHalf = -1;
    }

    update(delta) {
      this.previousX = this.x;
      this.previousY = this.y;
      if (this.trick) this.updateTrick(delta);
      else if (this.data.type === "moving") this.updateMotion(delta);

      this.halves.forEach((half, index) => {
        if (half.phase === "solid") return;
        half.timer -= delta;
        if (half.phase === "warning" && half.timer <= 0) {
          half.phase = "fading";
          half.timer = CONFIG.crumble.transitionDuration;
        } else if (half.phase === "fading" && half.timer <= 0) {
          half.phase = "hidden";
          half.timer = CONFIG.crumble.hiddenDuration;
        } else if (half.phase === "hidden" && half.timer <= 0) {
          half.phase = "returning";
          half.timer = CONFIG.crumble.transitionDuration;
        } else if (half.phase === "returning" && half.timer <= 0) {
          half.phase = "solid";
          half.timer = 0;
          if (this.breakingHalf === index) this.breakingHalf = -1;
        }
      });
    }

    // Re-roll speed and direction at random times, easing so riders are never jolted off.
    updateMotion(delta) {
      const motion = CONFIG.platformMotion;
      const { axis, min, max, speed } = this.data;
      this.motionTimer -= delta;
      if (this.motionTimer <= 0) {
        this.motionTimer = randomBetween(motion.changeMin, motion.changeMax);
        let direction = Math.sign(this.velocity) || (Math.random() < 0.5 ? -1 : 1);
        if (Math.random() < motion.reverseProbability) direction *= -1;
        this.targetVelocity = Math.random() < motion.stallProbability
          ? 0
          : direction * speed * randomBetween(motion.speedFactorMin, motion.speedFactorMax);
      }
      const change = motion.acceleration * delta;
      this.velocity += clamp(this.targetVelocity - this.velocity, -change, change);
      const next = this[axis] + this.velocity * delta;
      this[axis] = clamp(next, min, max);
      if (next < min || next > max) {
        const inward = next < min ? 1 : -1;
        this.velocity = inward * Math.abs(this.velocity) * 0.5;
        this.targetVelocity = inward * Math.abs(this.targetVelocity);
      }
    }

    // Dart sideways, wait, then glide back. Riders are not carried during the dart.
    startTrick(targetX) {
      this.trick = { phase: "dart", homeX: this.x, targetX, timer: CONFIG.trick.holdDuration };
      this.velocity = 0;
    }

    updateTrick(delta) {
      const trick = this.trick;
      if (trick.phase === "hold") {
        trick.timer -= delta;
        if (trick.timer <= 0) trick.phase = "return";
        return;
      }
      const darting = trick.phase === "dart";
      const distance = (darting ? trick.targetX : trick.homeX) - this.x;
      const step = (darting ? CONFIG.trick.speed : CONFIG.trick.returnSpeed) * delta;
      this.x += clamp(distance, -step, step);
      if (Math.abs(distance) > step) return;
      if (darting) trick.phase = "hold";
      else this.trick = null;
    }

    // Everywhere this platform normally reaches.
    reach() {
      const { axis, min, max, width } = this.data;
      return axis === "x"
        ? { left: Math.min(min, this.x), right: Math.max(max, this.x) + width }
        : { left: this.x, right: this.x + width };
    }

    // A nearby jump may startle the platform into darting the other way.
    maybeDodge(player) {
      const motion = CONFIG.platformMotion;
      if (this.data.type !== "moving" || player.support === this) return;
      const distance = Math.abs(this.x + this.data.width / 2 - (player.x + player.width / 2));
      if (distance > motion.dodgeRange || Math.random() >= motion.dodgeProbability) return;
      const direction = -(Math.sign(this.velocity) || 1);
      this.targetVelocity = direction * this.data.speed * motion.dodgeSpeedFactor;
      this.motionTimer = motion.dodgeDuration;
    }

    halfAlpha(index, visualTime) {
      const half = this.halves[index];
      if (!half) return 1;
      if (half.phase === "hidden") return 0;
      if (half.phase === "warning") {
        return Math.sin(visualTime * CONFIG.crumble.flickerSpeed) > -0.15 ? 1 : 0.25;
      }
      if (half.phase === "fading") return half.timer / CONFIG.crumble.transitionDuration;
      if (half.phase === "returning") return 1 - half.timer / CONFIG.crumble.transitionDuration;
      return 1;
    }

    isHalfSolid(index, visualTime) {
      if (this.halves.length === 0) return true;
      if (this.halves[index].phase === "warning") return true;
      return this.halfAlpha(index, visualTime) >= 0.72;
    }

    onLanding(index) {
      if (this.data.type !== "crumbling" || this.breakingHalf !== -1) return;
      this.breakingHalf = Math.random() < CONFIG.crumble.breakingHalfProbability ? 0 : 1;
      const half = this.halves[this.breakingHalf];
      half.phase = "warning";
      half.timer = CONFIG.crumble.warningDuration;
    }

    segments(visualTime) {
      if (this.halves.length === 0) return [{ left: this.x, right: this.x + this.data.width, index: 0 }];
      const halfWidth = this.data.width / 2;
      return this.halves
        .map((half, index) => ({
          left: this.x + index * halfWidth,
          right: this.x + (index + 1) * halfWidth,
          index,
          alpha: this.halfAlpha(index, visualTime),
        }))
        .filter((segment) => this.isHalfSolid(segment.index, visualTime));
    }

    draw(context, cameraX, visualTime) {
      const width = this.data.width;
      const halfWidth = width / 2;
      for (let index = 0; index < (this.halves.length ? 2 : 1); index += 1) {
        const left = this.x + (this.halves.length ? index * halfWidth : 0) - cameraX;
        const segmentWidth = this.halves.length ? halfWidth - 3 : width;
        const alpha = this.halves.length ? this.halfAlpha(index, visualTime) : 1;
        if (alpha <= 0.02) continue;
        context.save();
        context.globalAlpha = alpha;
        const warning = this.halves[index] && this.halves[index].phase === "warning";
        const fill = context.createLinearGradient(0, this.y, 0, this.y + this.data.height);
        fill.addColorStop(0, warning ? "#39232d" : "#18282e");
        fill.addColorStop(1, "#0b1418");
        context.fillStyle = fill;
        context.fillRect(left, this.y, segmentWidth, this.data.height);
        context.shadowColor = warning ? CONFIG.colors.pink : CONFIG.colors.cyan;
        context.shadowBlur = warning ? 16 : 12;
        context.fillStyle = warning ? CONFIG.colors.pink : CONFIG.colors.cyan;
        context.fillRect(left, this.y, segmentWidth, 2);
        context.shadowBlur = 0;
        context.fillStyle = "rgba(220, 244, 241, .14)";
        context.fillRect(left + 10, this.y + 8, Math.max(8, segmentWidth - 20), 1);
        if (warning) {
          context.strokeStyle = `rgba(255, 113, 139, ${0.45 + Math.sin(visualTime * 28) * 0.3})`;
          context.lineWidth = 2;
          context.beginPath();
          context.moveTo(left + segmentWidth * 0.52, this.y + 2);
          context.lineTo(left + segmentWidth * 0.42, this.y + 7);
          context.lineTo(left + segmentWidth * 0.58, this.y + 10);
          context.lineTo(left + segmentWidth * 0.49, this.y + 14);
          context.stroke();
        }
        context.restore();
      }
    }
  }

  class Player {
    constructor() {
      this.reset();
    }

    reset() {
      this.width = CONFIG.player.width;
      this.height = CONFIG.player.height;
      this.x = CONFIG.player.startX;
      this.y = CONFIG.groundY - CONFIG.player.height;
      this.previousX = this.x;
      this.previousY = this.y;
      this.velocityY = 0;
      this.facing = 1;
      this.grounded = true;
      this.support = "ground";
      this.supportHalf = 0;
      this.jumpsUsed = 0;
      this.coyoteTimer = CONFIG.player.coyoteTime;
      this.jumpBuffer = 0;
      this.invulnerable = 0;
      this.runTime = 0;
    }

    draw(context, cameraX, visualTime) {
      if (this.invulnerable > 0 && Math.floor(visualTime * 13) % 2 === 0) return;
      const x = this.x - cameraX;
      const stride = this.grounded ? Math.sin(this.runTime) * 5 : 0;
      const bob = this.grounded ? Math.abs(Math.sin(this.runTime * 2)) * 1.5 : 0;
      context.save();
      // The figure is drawn 48px tall (-27 to 21); fit it exactly inside the hitbox.
      const scale = this.height / 48;
      context.translate(x + this.width / 2, this.y + this.height - 21 * scale + bob);
      context.scale(this.facing < 0 ? -scale : scale, scale);
      context.shadowColor = CONFIG.colors.lime;
      context.shadowBlur = 20;
      context.strokeStyle = "#e9ffad";
      context.lineWidth = 4;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(-5, 11);
      context.lineTo(-7 + stride, 19);
      context.moveTo(5, 11);
      context.lineTo(7 - stride, 19);
      context.stroke();
      context.fillStyle = CONFIG.colors.lime;
      context.strokeStyle = "#efffbd";
      context.lineWidth = 1.5;
      context.beginPath();
      context.rect(-10, -5, 20, 20);
      context.fill();
      context.stroke();
      context.fillStyle = "#dff9ff";
      context.beginPath();
      context.arc(0, -17, 10, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
      context.fillStyle = "#102028";
      context.beginPath();
      context.ellipse(2, -17, 5, 3.5, 0, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = CONFIG.colors.cyan;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(-9, 0);
      context.lineTo(-15, 5 + stride * 0.4);
      context.moveTo(9, 0);
      context.lineTo(15, 5 - stride * 0.4);
      context.stroke();
      if (!this.grounded) {
        context.fillStyle = "rgba(121, 220, 228, .8)";
        context.beginPath();
        context.moveTo(-5, 15);
        context.lineTo(0, 24 + Math.sin(visualTime * 20) * 2);
        context.lineTo(5, 15);
        context.closePath();
        context.fill();
      }
      context.restore();
    }
  }

  class Shard {
    constructor(data, index) {
      this.data = data;
      this.phase = index * 1.73;
      this.collected = false;
    }

    getY(visualTime) {
      return this.data.y + Math.sin(visualTime * CONFIG.shard.bobSpeed + this.phase) * CONFIG.shard.bobHeight;
    }

    draw(context, cameraX, visualTime) {
      if (this.collected) return;
      const x = this.data.x - cameraX;
      const y = this.getY(visualTime);
      context.save();
      context.translate(x, y);
      context.rotate(visualTime * CONFIG.shard.rotationSpeed + this.phase);
      context.shadowColor = this.data.color;
      context.shadowBlur = 18;
      context.fillStyle = "rgba(10, 22, 27, .94)";
      context.strokeStyle = this.data.color;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, -12);
      context.lineTo(9, -2);
      context.lineTo(6, 11);
      context.lineTo(-6, 11);
      context.lineTo(-9, -2);
      context.closePath();
      context.fill();
      context.stroke();
      context.restore();
      context.fillStyle = this.data.color;
      context.font = '10px "DM Mono", Consolas, monospace';
      context.textAlign = "center";
      context.fillText(this.data.label, x, y + 27);
    }
  }

  class Predator {
    constructor(data) {
      this.data = data;
      this.width = CONFIG.predator.width;
      this.height = CONFIG.predator.height;
      this.reset();
    }

    reset() {
      this.x = this.data.x;
      this.direction = Math.random() < CONFIG.predator.initialLeftProbability ? -1 : 1;
      this.targetX = this.x;
      this.lift = 0;
      this.hopVelocity = 0;
      this.dashSpeed = CONFIG.predator.dashSpeed;
      this.patrolSpeed = CONFIG.predator.patrolSpeed;
      this.turnTimer = 0;
      this.startPatrol();
    }

    startPatrol() {
      this.state = "patrol";
      this.timer = randomBetween(CONFIG.predator.intervalMin, CONFIG.predator.intervalMax);
    }

    startTelegraph() {
      this.state = "telegraph";
      this.timer = CONFIG.predator.telegraphDuration;
    }

    // Walkable range: the predator's own ground, cut short at an open pit.
    bounds(pit) {
      let { min, max } = this.data;
      if (pit.isOpen()) {
        const margin = this.width / 2 + CONFIG.predator.pitEdgeMargin;
        if (this.x < pit.x + CONFIG.pit.width / 2) max = Math.max(min, Math.min(max, pit.x - margin));
        else min = Math.min(max, Math.max(min, pit.x + CONFIG.pit.width + margin));
      }
      return { min, max };
    }

    // After the warning: fake out, or charge with a random speed, aim, and sometimes a hop.
    attack(player, limits) {
      const config = CONFIG.predator;
      if (Math.random() < config.feintProbability) {
        this.state = "patrol";
        this.timer = randomBetween(config.feintDelayMin, config.feintDelayMax);
        this.direction *= -1;
        return;
      }
      this.state = "dash";
      this.timer = config.dashDuration;
      this.dashSpeed = config.dashSpeed * randomBetween(config.dashSpeedFactorMin, config.dashSpeedFactorMax);
      const aim = player.x + player.width / 2 + randomBetween(-config.aimError, config.aimError);
      this.targetX = clamp(aim, limits.min, limits.max);
      this.direction = this.targetX >= this.x ? 1 : -1;
      if (Math.random() < config.hopProbability) this.hopVelocity = config.hopForce;
    }

    updateHop(delta) {
      if (this.lift <= 0 && this.hopVelocity <= 0) return;
      this.hopVelocity -= CONFIG.predator.hopGravity * delta;
      this.lift += this.hopVelocity * delta;
      if (this.lift <= 0) {
        this.lift = 0;
        this.hopVelocity = 0;
      }
    }

    update(delta, player, pit) {
      const config = CONFIG.predator;
      const limits = this.bounds(pit);
      this.updateHop(delta);
      this.timer -= delta;
      if (this.state === "patrol") {
        this.turnTimer -= delta;
        if (this.turnTimer <= 0) {
          this.turnTimer = randomBetween(config.turnMin, config.turnMax);
          this.direction = Math.random() < 0.5 ? -1 : 1;
          this.patrolSpeed = config.patrolSpeed
            * randomBetween(config.patrolSpeedFactorMin, config.patrolSpeedFactorMax);
        }
        this.x += this.direction * this.patrolSpeed * delta;
        if (this.x <= limits.min) this.direction = 1;
        else if (this.x >= limits.max) this.direction = -1;
        if (this.timer <= 0) this.startTelegraph();
      } else if (this.state === "telegraph") {
        if (this.timer <= 0) this.attack(player, limits);
      } else if (this.state === "dash") {
        const distance = this.targetX - this.x;
        this.x += Math.sign(distance) * Math.min(Math.abs(distance), this.dashSpeed * delta);
        if (this.timer <= 0 || (Math.abs(distance) < 1 && this.lift === 0)) {
          if (Math.random() < config.chainProbability) this.startTelegraph();
          else {
            this.state = "recover";
            this.timer = config.recoveryDuration;
          }
        }
      } else {
        this.x += this.direction * config.patrolSpeed * config.recoverySpeedFactor * delta;
        if (this.timer <= 0) this.startPatrol();
      }
      this.x = clamp(this.x, limits.min, limits.max);
    }

    draw(context, cameraX, visualTime) {
      const crouch = this.state === "telegraph" ? 4 : this.state === "dash" ? 0 : 0;
      const x = this.x - cameraX;
      const y = CONFIG.groundY - this.height + crouch - this.lift;
      context.save();
      context.translate(x, y);
      context.shadowColor = CONFIG.colors.pink;
      context.shadowBlur = this.state === "dash" ? 24 : 15;
      context.fillStyle = this.state === "telegraph" ? "#ff9cad" : CONFIG.colors.pink;
      context.beginPath();
      context.moveTo(-this.width / 2, this.height - 2);
      context.quadraticCurveTo(-this.width / 2 - 2, 8, -8, 5);
      context.quadraticCurveTo(0, -1, 8, 5);
      context.quadraticCurveTo(this.width / 2 + 2, 8, this.width / 2, this.height - 2);
      context.closePath();
      context.fill();
      context.shadowBlur = 0;
      context.fillStyle = "#21151d";
      context.beginPath();
      context.arc(-6, 12, 3, 0, Math.PI * 2);
      context.arc(6, 12, 3, 0, Math.PI * 2);
      context.fill();
      context.shadowColor = "#fff0a4";
      context.shadowBlur = this.state === "telegraph" ? 11 : 0;
      context.fillStyle = this.state === "telegraph" && Math.sin(visualTime * 28) > 0 ? "#fff0a4" : "#fff3f5";
      context.beginPath();
      context.arc(-6, 12, 1.3, 0, Math.PI * 2);
      context.arc(6, 12, 1.3, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
      context.strokeStyle = CONFIG.colors.pink;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(-9, this.height - 1);
      context.lineTo(-12, this.height + 4 + Math.sin(visualTime * 12) * 2);
      context.moveTo(9, this.height - 1);
      context.lineTo(12, this.height + 4 - Math.sin(visualTime * 12) * 2);
      context.stroke();
      if (this.state === "telegraph") {
        context.fillStyle = "#fff0a4";
        context.font = '700 19px "DM Mono", Consolas, monospace';
        context.textAlign = "center";
        context.fillText("!", 0, -9 - Math.sin(visualTime * 24) * 2);
      }
      context.restore();
    }
  }

  class Pit {
    constructor(game) {
      this.game = game;
      this.reset();
    }

    reset() {
      this.x = CONFIG.pit.initialX;
      this.phase = "open";
      this.timer = randomBetween(CONFIG.pit.intervalMin, CONFIG.pit.intervalMax);
      this.shake = 0;
    }

    isOpen() {
      return this.phase === "open" || this.phase === "warning" || this.phase === "opening";
    }

    overlaps(left, right) {
      return this.isOpen() && right > this.x && left < this.x + CONFIG.pit.width;
    }

    chooseLocation() {
      const playerCenter = this.game.player.x + CONFIG.player.width / 2;
      let minX = CONFIG.pit.startSafeWidth;
      let maxX = CONFIG.worldWidth - CONFIG.pit.finishSafeWidth - CONFIG.pit.width;
      if (CONFIG.endless.enabled) {
        minX = Math.max(minX, playerCenter - CONFIG.endless.pitBehind);
        maxX = playerCenter + CONFIG.endless.pitAhead;
      }
      for (let attempt = 0; attempt < CONFIG.pit.locationAttempts; attempt += 1) {
        const candidate = randomBetween(minX, maxX);
        const playerSafe = Math.abs(candidate + CONFIG.pit.width / 2 - playerCenter)
          > CONFIG.pit.width / 2 + CONFIG.pit.playerSafeMargin;
        const predatorSafe = this.game.predators.every((predator) =>
          Math.abs(candidate + CONFIG.pit.width / 2 - predator.x)
            > CONFIG.pit.width / 2 + CONFIG.pit.predatorSafeMargin);
        if (playerSafe && predatorSafe
          && Math.abs(candidate - this.x) > CONFIG.pit.width * CONFIG.pit.minimumRelocationWidths) {
          return candidate;
        }
      }
      return maxX - playerCenter > playerCenter - minX ? maxX : minX;
    }

    update(delta) {
      if (this.phase === "open") {
        this.timer -= delta;
        if (this.timer <= 0) {
          this.phase = "warning";
          this.timer = CONFIG.pit.warningDuration;
        }
      } else if (this.phase === "warning") {
        this.shake = randomBetween(-2, 2);
        this.timer -= delta;
        if (this.timer <= 0) {
          this.x = this.chooseLocation();
          this.phase = "opening";
          this.timer = CONFIG.pit.openingDuration;
          this.game.message("Ground shift detected — pit relocated!");
        }
      } else if (this.phase === "opening") {
        this.timer -= delta;
        if (this.timer <= 0) {
          this.phase = "open";
          this.shake = 0;
          this.timer = randomBetween(CONFIG.pit.intervalMin, CONFIG.pit.intervalMax);
        }
      }
    }

    draw(context, cameraX, visualTime) {
      const screenX = this.x - cameraX;
      const width = CONFIG.pit.width;
      const warning = this.phase === "warning";
      const shake = warning ? Math.sin(visualTime * CONFIG.pit.warningShakeSpeed) * CONFIG.pit.warningShake : this.shake;
      context.save();
      context.fillStyle = "#04090d";
      context.fillRect(screenX + shake, CONFIG.groundY, width, CONFIG.height - CONFIG.groundY);
      context.shadowColor = warning ? CONFIG.colors.pink : "#fe465f";
      context.shadowBlur = warning ? 22 : 12;
      context.fillStyle = warning ? CONFIG.colors.pink : "rgba(255, 78, 105, .78)";
      context.fillRect(screenX + shake, CONFIG.groundY, width, 3);
      context.fillRect(screenX + shake, CONFIG.groundY, 2, 20);
      context.fillRect(screenX + shake + width - 2, CONFIG.groundY, 2, 20);
      context.shadowBlur = 0;
      if (warning) {
        context.fillStyle = "#ffd1d8";
        context.font = '700 12px "DM Mono", Consolas, monospace';
        context.textAlign = "center";
        context.fillText("PIT SHIFT", screenX + width / 2 + shake, CONFIG.groundY - 12);
      }
      context.restore();
    }
  }

  class Particles {
    constructor() {
      this.items = [];
    }

    burst(x, y, color, count = CONFIG.effects.particleCount) {
      const reducedCount = reducedMotion ? Math.ceil(count / 2) : count;
      for (let index = 0; index < reducedCount; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = randomBetween(55, 190);
        const life = randomBetween(0.25, 0.7);
        this.items.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: randomBetween(2, 4),
          life,
          maxLife: life,
          color,
        });
      }
    }

    update(delta) {
      for (let index = this.items.length - 1; index >= 0; index -= 1) {
        const particle = this.items[index];
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += 180 * delta;
        particle.life -= delta;
        if (particle.life <= 0) this.items.splice(index, 1);
      }
    }

    draw(context, cameraX) {
      this.items.forEach((particle) => {
        context.save();
        context.globalAlpha = Math.max(0, particle.life / particle.maxLife);
        context.fillStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = 9;
        context.fillRect(particle.x - cameraX, particle.y, particle.size, particle.size);
        context.restore();
      });
    }
  }

  class AudioEngine {
    constructor(button) {
      this.button = button;
      this.muted = false;
      this.context = null;
      this.updateButton();
    }

    toggle() {
      this.muted = !this.muted;
      this.updateButton();
      if (!this.muted) this.unlock();
    }

    updateButton() {
      this.button.setAttribute("aria-pressed", String(this.muted));
      this.button.setAttribute("aria-label", this.muted ? "Turn sound on" : "Mute sound");
      this.button.innerHTML = this.muted ? "♫ <span>Sound off</span>" : "♫ <span>Sound on</span>";
    }

    unlock() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!this.context) this.context = new AudioContextClass();
      if (this.context.state === "suspended") this.context.resume();
    }

    play(effect) {
      if (this.muted) return;
      this.unlock();
      if (!this.context) return;
      const [frequency, duration] = CONFIG.audio[effect] || CONFIG.audio.collect;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = effect === "hit" ? "sawtooth" : "sine";
      oscillator.frequency.setValueAtTime(frequency, this.context.currentTime);
      if (effect === "collect" || effect === "win") {
        oscillator.frequency.exponentialRampToValueAtTime(frequency * CONFIG.audio.pitchRise, this.context.currentTime + duration);
      }
      gain.gain.setValueAtTime(0.0001, this.context.currentTime);
      gain.gain.exponentialRampToValueAtTime(CONFIG.audio.peakGain, this.context.currentTime + CONFIG.audio.attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(this.context.destination);
      oscillator.start();
      oscillator.stop(this.context.currentTime + duration + CONFIG.audio.tail);
    }
  }

  class HUD {
    constructor(root) {
      this.score = root.querySelector("#game-score");
      this.lives = root.querySelector("#game-lives");
      this.time = root.querySelector("#game-time");
      this.progress = root.querySelector(".game-progress");
      this.progressFill = root.querySelector("#game-progress-fill");
    }

    update(game) {
      this.score.textContent = String(game.levelScore()).padStart(2, "0");
      this.lives.textContent = String(game.lives).padStart(2, "0");
      this.time.textContent = String(Math.max(0, Math.ceil(CONFIG.duration - game.elapsed))).padStart(2, "0");
      this.progress.setAttribute("aria-valuenow", String(game.levelScore()));
      this.progressFill.style.width = `${(game.levelScore() / CONFIG.targetShards) * 100}%`;
    }

    draw(context, game) {
      const panels = [
        { x: 20, width: 170, label: "SCORE", value: `${String(game.levelScore()).padStart(2, "0")} / 08`, color: CONFIG.colors.lime },
        { x: 204, width: 120, label: "LIVES", value: String(game.lives).padStart(2, "0"), color: CONFIG.colors.pink },
        ...(CONFIG.endless.enabled
          ? [{ x: 338, width: 190, label: `LEVEL ${String(game.level()).padStart(2, "0")}`, value: `${game.distance()} m`, color: "#b2a1ff" }]
          : []),
        { x: CONFIG.width - 146, width: 126, label: "TIME", value: String(Math.max(0, Math.ceil(CONFIG.duration - game.elapsed))).padStart(2, "0"), color: CONFIG.colors.cyan },
      ];
      context.save();
      panels.forEach((panel) => {
        context.fillStyle = "rgba(4, 12, 16, .86)";
        context.fillRect(panel.x, 14, panel.width, 64);
        context.strokeStyle = `${panel.color}88`;
        context.lineWidth = 1;
        context.strokeRect(panel.x + 0.5, 14.5, panel.width - 1, 63);
        context.fillStyle = CONFIG.colors.muted;
        context.font = '12px "DM Mono", Consolas, monospace';
        context.textAlign = "left";
        context.fillText(panel.label, panel.x + 12, 37);
        context.fillStyle = panel.color;
        context.font = '700 24px "DM Mono", Consolas, monospace';
        context.fillText(panel.value, panel.x + 12, 67);
      });
      context.restore();
    }
  }

  class Game {
    constructor(root) {
      this.root = root;
      this.canvas = root.querySelector("#signal-game");
      this.context = this.canvas.getContext("2d");
      this.startButton = root.querySelector("#game-start");
      this.pauseButton = root.querySelector("#game-pause");
      this.muteButton = root.querySelector("#game-mute");
      this.messageElement = root.querySelector("#game-message");
      this.hud = new HUD(root);
      this.audio = new AudioEngine(this.muteButton);
      this.sections = [];
      this.platforms = [];
      this.shards = [];
      this.predators = [];
      this.player = new Player();
      this.pit = new Pit(this);
      this.particles = new Particles();
      this.keys = new Set();
      this.state = "ready";
      this.defaultMessage = "Move, double-jump, and keep running. Every shard adds time; enter platforms from above.";
      this.score = 0;
      this.lives = CONFIG.player.startingLives;
      this.elapsed = 0;
      this.visualTime = 0;
      this.cameraX = 0;
      this.accumulator = 0;
      this.lastTimestamp = 0;
      this.frameId = 0;
      this.visible = true;
      this.noticeTimer = 0;
      this.shakeTimer = 0;
      this.flashTimer = 0;
      this.checkpointIndex = 0;
      this.abortController = new AbortController();
      this.observer = null;

      if (!this.context) {
        this.messageElement.textContent = "Canvas is unavailable in this browser, so Neural Leap cannot start.";
        this.startButton.disabled = true;
        return;
      }
      this.bindEvents();
      this.resetWorld();
      this.render();
      this.observeVisibility();
      this.updateReadout();
    }

    message(text) {
      this.messageElement.textContent = text;
      this.noticeTimer = CONFIG.messageDuration;
    }

    resetWorld() {
      this.player.reset();
      this.furthestX = this.player.x;
      this.sections = [];
      this.updateSections();
      this.pit.reset();
      this.particles.items.length = 0;
      this.score = 0;
      this.lives = CONFIG.player.startingLives;
      this.elapsed = 0;
      this.visualTime = 0;
      this.cameraX = 0;
      this.accumulator = 0;
      this.checkpointIndex = 0;
      this.shakeTimer = 0;
      this.flashTimer = 0;
    }

    // Keep the previous, current, and next sections; build ahead and drop what is far behind.
    updateSections() {
      const current = Math.floor(this.player.x / CONFIG.worldWidth);
      const last = CONFIG.endless.enabled ? current + 1 : 0;
      const newest = this.sections.at(-1)?.index ?? -1;
      if (newest >= last) return;
      for (let index = newest + 1; index <= last; index += 1) {
        const layout = createSection(index);
        this.sections.push({
          index,
          platforms: layout.platforms.map((data) => new Platform(data)),
          shards: layout.shards.map((data, order) => new Shard(data, order)),
          predators: layout.predators.map((data) => new Predator(data)),
        });
      }
      this.sections = this.sections.filter((section) => section.index >= current - 1);
      this.platforms = this.sections.flatMap((section) => section.platforms);
      this.shards = this.sections.flatMap((section) => section.shards);
      this.predators = this.sections.flatMap((section) => section.predators);
    }

    // Shards collected toward the current level's eight.
    levelScore() {
      return CONFIG.endless.enabled ? this.score % CONFIG.targetShards : this.score;
    }

    level() {
      return Math.floor(this.score / CONFIG.targetShards) + 1;
    }

    distance() {
      return Math.floor((this.furthestX - CONFIG.player.startX) / CONFIG.endless.pixelsPerMeter);
    }

    bindEvents() {
      const signal = this.abortController.signal;
      this.canvas.addEventListener("pointerdown", (event) => {
        this.canvas.focus({ preventScroll: true });
        if (this.state === "ready" || this.state === "won" || this.state === "lost") {
          event.preventDefault();
          this.start();
        }
      }, { signal });
      this.canvas.addEventListener("keydown", (event) => this.handleKeyDown(event), { signal });
      this.canvas.addEventListener("keyup", (event) => this.handleKeyUp(event), { signal });
      this.canvas.addEventListener("blur", () => this.keys.clear(), { signal });
      this.startButton.addEventListener("click", () => this.start(), { signal });
      this.pauseButton.addEventListener("click", () => this.togglePause(), { signal });
      this.muteButton.addEventListener("click", () => this.audio.toggle(), { signal });
      this.root.querySelectorAll(".game-control").forEach((control) => {
        const action = control.dataset.action;
        const release = () => {
          this.keys.delete(action);
          control.classList.remove("is-held");
        };
        control.addEventListener("pointerdown", (event) => {
          if (this.state !== "playing") return;
          event.preventDefault();
          control.classList.add("is-held");
          if (action === "jump") this.requestJump();
          else this.keys.add(action);
          control.setPointerCapture(event.pointerId);
          this.canvas.focus({ preventScroll: true });
        }, { signal });
        control.addEventListener("pointerup", release, { signal });
        control.addEventListener("pointercancel", release, { signal });
        control.addEventListener("lostpointercapture", release, { signal });
      });
      window.addEventListener("blur", () => this.keys.clear(), { signal });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && this.state === "playing") this.pause(true);
      }, { signal });
    }

    observeVisibility() {
      if (!("IntersectionObserver" in window)) {
        this.requestIdleFrame();
        return;
      }
      this.observer = new IntersectionObserver((entries) => {
        this.visible = entries[0].isIntersecting;
        if (!this.visible && this.state === "playing") this.pause(true);
        else if (this.visible) this.requestIdleFrame();
      }, { threshold: 0.05 });
      this.observer.observe(this.canvas);
    }

    handleKeyDown(event) {
      if (this.state !== "playing" || document.activeElement !== this.canvas) return;
      const key = event.key.toLowerCase();
      if (["arrowleft", "arrowright", "a", "d", "arrowup", "w", " "].includes(key)) {
        event.preventDefault();
      }
      if (key === "arrowleft" || key === "a") this.keys.add("left");
      if (key === "arrowright" || key === "d") this.keys.add("right");
      if ((key === "arrowup" || key === "w" || event.code === "Space") && !event.repeat) this.requestJump();
      if (key === "escape") {
        event.preventDefault();
        this.togglePause();
      }
    }

    handleKeyUp(event) {
      const key = event.key.toLowerCase();
      if (key === "arrowleft" || key === "a") this.keys.delete("left");
      if (key === "arrowright" || key === "d") this.keys.delete("right");
    }

    requestJump() {
      if (this.state === "playing") this.player.jumpBuffer = CONFIG.player.jumpBuffer;
    }

    start() {
      if (!this.context) return;
      this.stopFrame();
      clearTimeout(this.restartTimer);
      this.restartTimer = 0;
      this.resetWorld();
      this.state = "playing";
      this.startButton.textContent = "Restart game";
      this.message(this.defaultMessage);
      this.audio.unlock();
      this.canvas.focus({ preventScroll: true });
      this.updateReadout();
      this.lastTimestamp = 0;
      this.frameId = requestAnimationFrame((time) => this.frame(time));
    }

    // Start over by itself after a hit, unless the visitor has moved on.
    scheduleRestart() {
      this.restartTimer = setTimeout(() => {
        this.restartTimer = 0;
        if (this.state !== "lost" || !this.visible || document.hidden) return;
        if (!this.root.contains(document.activeElement)) return;
        this.start();
      }, CONFIG.player.restartDelay * 1000);
    }

    stopFrame() {
      if (this.frameId) cancelAnimationFrame(this.frameId);
      this.frameId = 0;
    }

    pause(automatic = false) {
      if (this.state !== "playing") return;
      this.state = "paused";
      this.keys.clear();
      this.stopFrame();
      this.message(automatic ? "Run paused while the lab is not in view." : "Run paused. Resume when you are ready.");
      this.updateReadout();
      this.render();
    }

    togglePause() {
      if (this.state === "playing") {
        this.pause(false);
      } else if (this.state === "paused") {
        this.state = "playing";
        this.message(this.defaultMessage);
        this.canvas.focus({ preventScroll: true });
        this.updateReadout();
        this.lastTimestamp = 0;
        this.frameId = requestAnimationFrame((time) => this.frame(time));
      }
    }

    finish(won, playSound = true) {
      this.state = won ? "won" : "lost";
      this.keys.clear();
      this.startButton.textContent = won ? "Play again" : "Retry";
      this.message(won
        ? "Production unlocked — eight skills collected. Well shipped!"
        : CONFIG.endless.enabled
          ? `System failed — ${this.distance()} m and ${this.score} shards.`
          : `System failed — ${this.score} of ${CONFIG.targetShards} shards. Try again.`);
      if (playSound) this.audio.play(won ? "win" : "hit");
      this.updateReadout();
      this.render();
    }

    updateReadout() {
      this.hud.update(this);
      this.pauseButton.disabled = this.state !== "playing" && this.state !== "paused";
      this.pauseButton.setAttribute("aria-pressed", String(this.state === "paused"));
      this.pauseButton.setAttribute("aria-label", this.state === "paused" ? "Resume game" : "Pause game");
      this.pauseButton.innerHTML = this.state === "paused" ? "▶ <span>Resume</span>" : "Ⅱ <span>Pause</span>";
      this.root.dataset.state = this.state;
    }

    frame(timestamp) {
      this.frameId = 0;
      if (this.state !== "playing" || !this.visible || document.hidden) return;
      if (!this.lastTimestamp) this.lastTimestamp = timestamp;
      const frameDelta = Math.min((timestamp - this.lastTimestamp) / 1000, CONFIG.maxFrameDelta);
      this.lastTimestamp = timestamp;
      this.accumulator += frameDelta;
      while (this.accumulator >= CONFIG.fixedStep && this.state === "playing") {
        this.update(CONFIG.fixedStep);
        this.accumulator -= CONFIG.fixedStep;
      }
      this.render();
      if (this.state === "playing") this.frameId = requestAnimationFrame((time) => this.frame(time));
      else this.requestIdleFrame();
    }

    requestIdleFrame() {
      if (!this.visible || document.hidden || reducedMotion || this.frameId
        || this.state === "playing" || this.state === "paused") return;
      this.frameId = requestAnimationFrame((timestamp) => this.idleFrame(timestamp));
    }

    idleFrame(timestamp) {
      this.frameId = 0;
      if (!this.visible || document.hidden || reducedMotion
        || this.state === "playing" || this.state === "paused") return;
      if (!this.lastTimestamp) this.lastTimestamp = timestamp;
      const delta = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
      this.lastTimestamp = timestamp;
      this.visualTime += delta;
      this.platforms.forEach((platform) => platform.update(delta));
      this.render();
      this.requestIdleFrame();
    }

    update(delta) {
      this.elapsed += delta;
      this.visualTime += delta;
      this.noticeTimer = Math.max(0, this.noticeTimer - delta);
      this.shakeTimer = Math.max(0, this.shakeTimer - delta);
      this.flashTimer = Math.max(0, this.flashTimer - delta);
      this.platforms.forEach((platform) => platform.update(delta));
      this.predators.forEach((predator) => predator.update(delta, this.player, this.pit));
      this.pit.update(delta);
      this.particles.update(delta);
      this.updatePlayer(delta);
      if (this.state !== "playing") return;
      this.updateSections();
      this.updateTricks(delta);
      this.updateCheckpoint();
      this.collectShards();
      this.resolvePredatorHits();
      if (this.state !== "playing") return;
      if (this.player.y > CONFIG.height + 48) {
        this.damage("You fell into the pit.");
        return;
      }
      const targetCamera = clamp(this.player.x - CONFIG.width * 0.36, 0, worldEnd() - CONFIG.width);
      this.cameraX += (targetCamera - this.cameraX) * Math.min(1, CONFIG.cameraFollow * delta);
      if (this.noticeTimer <= 0 && this.messageElement.textContent !== this.defaultMessage) {
        this.messageElement.textContent = this.defaultMessage;
      }
      if (this.elapsed >= CONFIG.duration) {
        this.finish(false);
        return;
      }
      this.updateReadout();
    }

    updatePlayer(delta) {
      const player = this.player;
      player.previousX = player.x;
      player.previousY = player.y;
      player.invulnerable = Math.max(0, player.invulnerable - delta);
      player.jumpBuffer = Math.max(0, player.jumpBuffer - delta);
      const support = player.support;
      if (player.grounded && support instanceof Platform) {
        if (support.trick?.phase !== "dart") player.x += support.x - support.previousX;
        player.y += support.y - support.previousY;
      }

      const direction = (this.keys.has("right") ? 1 : 0) - (this.keys.has("left") ? 1 : 0);
      if (direction) player.facing = direction;
      player.runTime += delta * (direction ? 14 : 3);
      player.x = clamp(player.x + direction * CONFIG.player.speed * delta, this.sections[0].index * CONFIG.worldWidth, worldEnd() - player.width);
      this.furthestX = Math.max(this.furthestX, player.x);

      if (player.grounded) {
        const stillSupported = support === "ground"
          ? !this.pit.overlaps(player.x, player.x + player.width)
          : support instanceof Platform && support.segments(this.visualTime).some((segment) =>
            segment.index === player.supportHalf
              && player.x + player.width > segment.left
              && player.x < segment.right);
        if (!stillSupported) {
          player.grounded = false;
          player.support = null;
          player.coyoteTimer = CONFIG.player.coyoteTime;
        } else {
          player.velocityY = 0;
          player.coyoteTimer = CONFIG.player.coyoteTime;
          if (support instanceof Platform) player.y = support.y - CONFIG.player.height;
          else player.y = CONFIG.groundY - CONFIG.player.height;
        }
      } else {
        player.coyoteTimer = Math.max(0, player.coyoteTimer - delta);
      }

      if (player.jumpBuffer > 0) {
        if (player.grounded || player.coyoteTimer > 0) this.jump(false);
        else if (player.jumpsUsed < 2) this.jump(true);
      }

      const previousBottom = player.y + CONFIG.player.height;
      if (!player.grounded) {
        player.velocityY = Math.min(player.velocityY + CONFIG.player.gravity * delta, CONFIG.player.maxFallSpeed);
        player.y += player.velocityY * delta;
        // Resolve sides and undersides first so a blocked jump cannot land from inside.
        this.resolvePlatformCollisions();
        if (!player.grounded && player.velocityY >= 0) this.landPlayer(previousBottom);
      } else {
        this.resolvePlatformCollisions();
      }
    }

    // Each time the player drops toward a moving platform, roll once: dodge, slip, or behave.
    updateTricks(delta) {
      const config = CONFIG.trick;
      const player = this.player;
      this.platforms.forEach((platform, index) => {
        if (platform.data.type !== "moving") return;
        const riding = player.grounded && player.support === platform;
        if (player.grounded && !riding) {
          platform.trickRolled = false;
          platform.slipTimer = 0;
        }
        if (riding && platform.slipTimer > 0) {
          platform.slipTimer -= delta;
          if (platform.slipTimer <= 0) this.startTrick(platform, index);
        }
        if (platform.trickRolled || platform.trick) return;
        const gap = platform.y - (player.y + player.height);
        const landing = !player.grounded && player.velocityY > 0 && gap >= 0 && gap < config.triggerHeight
          && player.x + player.width > platform.x && player.x < platform.x + platform.data.width;
        if (!landing) return;
        platform.trickRolled = true;
        const roll = Math.random();
        if (roll < config.dodgeProbability) this.startTrick(platform, index);
        else if (roll < config.dodgeProbability + config.slipProbability) {
          platform.slipTimer = randomBetween(config.slipDelayMin, config.slipDelayMax);
        }
      });
    }

    // Pick a random side with room, staying clear of the neighbors so nobody gets squeezed.
    startTrick(platform, index) {
      const config = CONFIG.trick;
      const before = this.platforms[index - 1];
      const after = this.platforms[index + 1];
      if (before?.trick || after?.trick) return;
      const minX = before ? before.reach().right + config.neighborGap : config.neighborGap;
      const maxX = (after ? after.reach().left - config.neighborGap : worldEnd()) - platform.data.width;
      const rooms = [-(platform.x - minX), maxX - platform.x]
        .filter((room, side) => (side ? room : -room) >= config.distanceMin);
      if (!rooms.length) return;
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const distance = Math.min(Math.abs(room), config.distanceMax);
      platform.startTrick(platform.x + Math.sign(room) * distance);
    }

    // Platforms are solid on every side: enter from above, bump the underside, stop at the edges.
    // Last step's positions tell us which side the player came from.
    resolvePlatformCollisions() {
      const player = this.player;
      const epsilon = 0.5;
      this.platforms.forEach((platform) => {
        const height = platform.data.height;
        const shift = platform.x - platform.previousX;
        platform.segments(this.visualTime).forEach((segment) => {
          const overlaps = player.x + player.width > segment.left && player.x < segment.right
            && player.y + player.height > platform.y && player.y < platform.y + height;
          if (!overlaps) return;
          const wasAbove = player.previousY + player.height <= platform.previousY + epsilon;
          const wasBelow = player.previousY >= platform.previousY + height - epsilon;
          const wasLeft = player.previousX + player.width <= segment.left - shift + epsilon;
          const wasRight = player.previousX >= segment.right - shift - epsilon;
          if (wasAbove) this.settlePlayer(platform.y, platform, segment.index);
          else if (wasLeft) player.x = segment.left - player.width;
          else if (wasRight) player.x = segment.right;
          else if (wasBelow) {
            player.y = platform.y + height;
            player.velocityY = Math.max(player.velocityY, 0);
          }
          // Otherwise a crumbled half re-formed around the player: let them fall clear.
        });
      });
    }

    jump(isDoubleJump) {
      const player = this.player;
      this.platforms.forEach((platform) => platform.maybeDodge(player));
      player.velocityY = -(isDoubleJump ? CONFIG.player.doubleJumpForce : CONFIG.player.jumpForce);
      player.grounded = false;
      player.support = null;
      player.jumpsUsed += 1;
      player.coyoteTimer = 0;
      player.jumpBuffer = 0;
      this.particles.burst(player.x + player.width / 2, player.y + player.height, CONFIG.colors.lime, 7);
      this.audio.play("jump");
    }

    landPlayer(previousBottom) {
      const player = this.player;
      const bottom = player.y + CONFIG.player.height;
      const candidates = [];
      this.platforms.forEach((platform) => {
        const previousTop = platform.previousY;
        if (previousBottom > previousTop + 1 || bottom < platform.y) return;
        platform.segments(this.visualTime).forEach((segment) => {
          if (player.x + player.width > segment.left && player.x < segment.right) {
            candidates.push({ y: platform.y, support: platform, half: segment.index });
          }
        });
      });
      const overlapsPit = this.pit.overlaps(player.x, player.x + player.width);
      if (!overlapsPit && previousBottom <= CONFIG.groundY && bottom >= CONFIG.groundY) {
        candidates.push({ y: CONFIG.groundY, support: "ground", half: 0 });
      }
      if (!candidates.length) return;
      candidates.sort((a, b) => a.y - b.y);
      const landing = candidates[0];
      this.settlePlayer(landing.y, landing.support, landing.half);
    }

    settlePlayer(surfaceY, support, half) {
      const player = this.player;
      player.y = surfaceY - player.height;
      player.velocityY = 0;
      player.grounded = true;
      player.support = support;
      player.supportHalf = half;
      player.jumpsUsed = 0;
      player.coyoteTimer = CONFIG.player.coyoteTime;
      if (support instanceof Platform) support.onLanding(half);
    }

    updateCheckpoint() {
      const count = CONFIG.endless.enabled ? Infinity : CONFIG.player.checkpointXs.length;
      while (this.checkpointIndex + 1 < count && this.player.x >= checkpointAt(this.checkpointIndex + 1)) {
        this.checkpointIndex += 1;
        this.message(`Checkpoint ${String(this.checkpointIndex + 1).padStart(2, "0")} secured.`);
      }
    }

    collectShards() {
      const playerCenterX = this.player.x + this.player.width / 2;
      const playerCenterY = this.player.y + this.player.height / 2;
      this.shards.forEach((shard) => {
        if (shard.collected) return;
        const dx = playerCenterX - shard.data.x;
        const dy = playerCenterY - shard.getY(this.visualTime);
        if (Math.hypot(dx, dy) > CONFIG.shard.pickupRadius) return;
        shard.collected = true;
        this.score += 1;
        this.particles.burst(shard.data.x, shard.getY(this.visualTime), shard.data.color);
        this.flashTimer = CONFIG.effects.flashDuration;
        this.audio.play("collect");
        this.message(`${shard.data.label} skill shard secured. ${CONFIG.targetShards - this.levelScore()} to go.`);
        if (CONFIG.endless.enabled) {
          this.elapsed = Math.max(0, this.elapsed - CONFIG.endless.shardTimeBonus);
          if (this.levelScore() === 0) {
            this.message(`Production unlocked — level ${this.level()}. Keep running!`);
            this.audio.play("win");
          }
        }
        this.updateReadout();
        if (!CONFIG.endless.enabled && this.score >= CONFIG.targetShards) this.finish(true);
      });
    }

    resolvePredatorHits() {
      const player = this.player;
      if (player.invulnerable > 0) return;
      for (const predator of this.predators) {
        const enemyLeft = predator.x - predator.width / 2;
        const enemyRight = predator.x + predator.width / 2;
        const enemyBottom = CONFIG.groundY - predator.lift;
        const enemyTop = enemyBottom - predator.height;
        const currentBottom = player.y + player.height;
        const overlapX = player.x + player.width > enemyLeft && player.x < enemyRight;
        const overlapY = currentBottom > enemyTop && player.y < enemyBottom;
        if (!overlapX || !overlapY) continue;
        this.damage("A predator caught you.");
        return;
      }
    }

    damage(reason) {
      if (this.state !== "playing" || this.player.invulnerable > 0) return;
      this.lives = Math.max(0, this.lives - 1);
      this.shakeTimer = reducedMotion ? 0 : CONFIG.effects.shakeDuration;
      this.flashTimer = reducedMotion ? 0 : CONFIG.effects.flashDuration;
      this.audio.play("hit");
      this.particles.burst(this.player.x + this.player.width / 2, this.player.y + this.player.height / 2, CONFIG.colors.pink, 20);
      const checkpointX = checkpointAt(this.checkpointIndex);
      this.player.x = checkpointX;
      if (this.pit.overlaps(checkpointX, checkpointX + this.player.width)) {
        this.player.x = Math.min(worldEnd() - this.player.width, checkpointX + CONFIG.pit.width + 32);
      }
      this.player.y = CONFIG.groundY - this.player.height;
      this.player.previousY = this.player.y;
      this.player.velocityY = 0;
      this.player.grounded = true;
      this.player.support = "ground";
      this.player.jumpsUsed = 0;
      this.player.coyoteTimer = CONFIG.player.coyoteTime;
      this.player.jumpBuffer = 0;
      this.player.invulnerable = CONFIG.player.invulnerability;
      this.cameraX = clamp(this.player.x - CONFIG.width * 0.36, 0, worldEnd() - CONFIG.width);
      this.updateReadout();
      if (this.lives <= 0) {
        this.finish(false, false);
        this.scheduleRestart();
        return;
      }
      this.message(`${reason} Respawned at your checkpoint — temporary shield active.`);
    }

    drawBackground(context) {
      const gradient = context.createLinearGradient(0, 0, 0, CONFIG.height);
      gradient.addColorStop(0, CONFIG.colors.skyTop);
      gradient.addColorStop(1, CONFIG.colors.skyBottom);
      context.fillStyle = gradient;
      context.fillRect(0, 0, CONFIG.width, CONFIG.height);
      const glow = context.createRadialGradient(CONFIG.width * 0.58, 335, 20, CONFIG.width * 0.58, 335, 520);
      glow.addColorStop(0, "rgba(42, 105, 103, .23)");
      glow.addColorStop(1, "rgba(4, 9, 13, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, CONFIG.width, CONFIG.height);
      for (let index = 0; index < 70; index += 1) {
        const x = (index * 157 + 29 - this.cameraX * 0.06) % CONFIG.width;
        const y = (index * 83 + 39) % 270;
        context.fillStyle = `rgba(196, 226, 220, ${0.15 + ((index * 7) % 5) * 0.06})`;
        context.fillRect((x + CONFIG.width) % CONFIG.width, y, index % 8 === 0 ? 2 : 1, 1);
      }
      CONFIG.skyline.layerSpacing.forEach((spacing, layer) => {
        const parallax = CONFIG.skyline.parallax[layer];
        const first = Math.floor((this.cameraX * parallax) / spacing) - 1;
        const count = Math.ceil(CONFIG.width / spacing) + 3;
        for (let index = first; index < first + count; index += 1) {
          const seed = Math.abs(index * 47 + layer * 113);
          const width = spacing * (0.52 + (seed % 24) / 100);
          const height = 50 + (seed * 17) % (layer === 0 ? 90 : layer === 1 ? 130 : 165);
          const screenX = index * spacing - this.cameraX * parallax;
          const top = 420 - height;
          context.fillStyle = ["rgba(12, 28, 35, .58)", "rgba(10, 23, 30, .74)", "rgba(8, 18, 24, .93)"][layer];
          context.fillRect(screenX, top, width, height);
          context.fillStyle = layer === 2 ? "rgba(121, 220, 228, .16)" : "rgba(196, 243, 106, .11)";
          for (let row = 0; row < Math.floor(height / 22); row += 1) {
            for (let column = 0; column < Math.floor(width / 15); column += 1) {
              if ((seed + row * 3 + column * 5) % 4 === 0) continue;
              context.fillRect(screenX + 7 + column * 13, top + 10 + row * 19, 3, 5);
            }
          }
        }
      });
    }

    drawGround(context) {
      const left = Math.max(0, this.cameraX - 10);
      const right = Math.min(worldEnd(), this.cameraX + CONFIG.width + 10);
      const pitLeft = this.pit.isOpen() ? this.pit.x : right;
      const pitRight = this.pit.isOpen() ? this.pit.x + CONFIG.pit.width : right;
      const sections = [[left, Math.min(right, pitLeft)], [Math.max(left, pitRight), right]];
      sections.forEach(([start, end]) => {
        if (end <= start) return;
        context.fillStyle = "#122126";
        context.fillRect(start, CONFIG.groundY, end - start, CONFIG.height - CONFIG.groundY);
        context.fillStyle = CONFIG.colors.lime;
        context.shadowColor = CONFIG.colors.lime;
        context.shadowBlur = 12;
        context.fillRect(start, CONFIG.groundY, end - start, 3);
        context.shadowBlur = 0;
        context.fillStyle = "rgba(196, 243, 106, .13)";
        for (let x = start + 18; x < end; x += 54) {
          context.fillRect(x, CONFIG.groundY + 15, 18, 2);
        }
      });
    }

    drawCheckpoints(context) {
      const perSection = CONFIG.player.checkpointXs.length;
      const first = this.sections[0].index * perSection;
      Array.from({ length: this.sections.length * perSection }, (_, order) => first + order).forEach((index) => {
        const x = checkpointAt(index);
        const screenX = x - this.cameraX;
        if (screenX < -20 || screenX > CONFIG.width + 20) return;
        const active = index <= this.checkpointIndex;
        context.save();
        context.strokeStyle = active ? CONFIG.colors.lime : "rgba(121, 220, 228, .3)";
        context.shadowColor = active ? CONFIG.colors.lime : CONFIG.colors.cyan;
        context.shadowBlur = active ? 12 : 4;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(x, CONFIG.groundY - 2);
        context.lineTo(x, CONFIG.groundY - 42);
        context.lineTo(x + 18, CONFIG.groundY - 35);
        context.lineTo(x, CONFIG.groundY - 28);
        context.stroke();
        context.restore();
      });
    }

    drawParticles(context) {
      this.particles.draw(context, this.cameraX);
    }

    drawOverlay(context) {
      if (this.state === "playing") return;
      context.fillStyle = "rgba(3, 9, 13, .68)";
      context.fillRect(0, 0, CONFIG.width, CONFIG.height);
      const title = this.state === "won"
        ? "PRODUCTION UNLOCKED"
        : this.state === "lost"
          ? (this.lives <= 0 ? "SYSTEM FAILED" : "SYSTEM FAILED — RETRY")
          : this.state === "paused"
            ? "RUN PAUSED"
            : "NEURAL LEAP";
      const detail = this.state === "won"
        ? "8 / 8 SKILL SHARDS SECURED"
        : this.state === "lost"
          ? CONFIG.endless.enabled
            ? `DISTANCE ${this.distance()} M   ·   SHARDS ${this.score}   ·   ${this.lives <= 0 ? "RESTARTING…" : "CLICK RETRY"}`
            : `SCORE ${String(this.score).padStart(2, "0")} / 08   ·   CLICK RETRY`
          : this.state === "paused"
            ? "CLICK RESUME OR PRESS ESC"
            : "CLICK TO START  ·  A / D OR ← / → TO MOVE";
      context.save();
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.shadowColor = this.state === "lost" ? CONFIG.colors.pink : CONFIG.colors.cyan;
      context.shadowBlur = 18;
      context.fillStyle = CONFIG.colors.text;
      context.font = '700 31px "DM Mono", Consolas, monospace';
      context.fillText(title, CONFIG.width / 2, CONFIG.height / 2 - 20, CONFIG.width - 80);
      context.shadowBlur = 0;
      context.fillStyle = "#b5c3c5";
      context.font = '14px "DM Mono", Consolas, monospace';
      context.fillText(detail, CONFIG.width / 2, CONFIG.height / 2 + 20, CONFIG.width - 70);
      context.fillStyle = CONFIG.colors.lime;
      context.font = '12px "DM Mono", Consolas, monospace';
      context.fillText("JUMP: SPACE / W / ↑  ·  DOUBLE-JUMP  ·  TOUCH CONTROLS BELOW", CONFIG.width / 2, CONFIG.height / 2 + 50, CONFIG.width - 70);
      context.restore();
    }

    render() {
      if (!this.context) return;
      const context = this.context;
      context.clearRect(0, 0, CONFIG.width, CONFIG.height);
      this.drawBackground(context);
      const shake = this.shakeTimer > 0 && !reducedMotion
        ? randomBetween(-CONFIG.effects.shakeAmplitude, CONFIG.effects.shakeAmplitude) * this.shakeTimer / CONFIG.effects.shakeDuration
        : 0;
      context.save();
      context.translate(shake, 0);
      context.save();
      context.translate(-this.cameraX, 0);
      const onScreen = (x, width) => x + width > this.cameraX - 60 && x < this.cameraX + CONFIG.width + 60;
      this.drawGround(context);
      this.drawCheckpoints(context);
      this.platforms.forEach((platform) => {
        if (onScreen(platform.x, platform.data.width)) platform.draw(context, 0, this.visualTime);
      });
      this.pit.draw(context, 0, this.visualTime);
      this.shards.forEach((shard) => {
        if (onScreen(shard.data.x, 0)) shard.draw(context, 0, this.visualTime);
      });
      this.predators.forEach((predator) => {
        if (onScreen(predator.x, 0)) predator.draw(context, 0, this.visualTime);
      });
      context.restore();
      this.drawParticles(context);
      this.player.draw(context, this.cameraX, this.visualTime);
      context.restore();
      this.hud.draw(context, this);
      if (this.flashTimer > 0 && !reducedMotion) {
        context.fillStyle = `rgba(207, 255, 156, ${this.flashTimer / CONFIG.effects.flashDuration * 0.18})`;
        context.fillRect(0, 0, CONFIG.width, CONFIG.height);
      }
      context.fillStyle = "rgba(1, 6, 9, .1)";
      for (let y = 0; y < CONFIG.height; y += 4) context.fillRect(0, y, CONFIG.width, 1);
      const vignette = context.createRadialGradient(CONFIG.width / 2, CONFIG.height / 2, 150, CONFIG.width / 2, CONFIG.height / 2, 630);
      vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
      vignette.addColorStop(1, "rgba(0, 0, 0, .38)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, CONFIG.width, CONFIG.height);
      this.drawOverlay(context);
    }

    destroy() {
      clearTimeout(this.restartTimer);
      this.stopFrame();
      this.observer?.disconnect();
      this.abortController.abort();
      delete this.root.neuralLeapGame;
    }
  }

  function initNeuralLeap(root = document.querySelector(".game-console")) {
    if (!root) return null;
    if (root.neuralLeapGame) return root.neuralLeapGame;
    const game = new Game(root);
    root.neuralLeapGame = game;
    return game;
  }

  window.initNeuralLeap = initNeuralLeap;
})();
