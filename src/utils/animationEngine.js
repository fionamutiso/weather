// Aurora Weather — Canvas Animation Engine
// All weather-based canvas animations live here

export class WeatherAnimationEngine {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.particles = []
    this.animationId = null
    this.conditionType = 'clearNight'
    this.width = canvas.width
    this.height = canvas.height
    this.tick = 0
    this.lightningTimer = 0
    this.lightningActive = false
    this.lightningAlpha = 0
    this.auroraWaves = this._initAuroraWaves()
    this.clouds = this._initClouds()
    this.performanceFactor = this._detectPerformance()
    this.visible = true

    // Pause when tab is hidden
    document.addEventListener('visibilitychange', this._handleVisibility.bind(this))
  }

  _detectPerformance() {
    const memory = navigator.deviceMemory || 4
    const cores = navigator.hardwareConcurrency || 4
    const mobile = /Mobi|Android/i.test(navigator.userAgent)
    if (mobile || memory < 2 || cores < 4) return 0.4
    if (memory < 4 || cores < 6) return 0.7
    return 1.0
  }

  _handleVisibility() {
    this.visible = !document.hidden
    if (this.visible && this.conditionType) {
      this._startLoop()
    }
  }

  resize(width, height) {
    this.width = width
    this.height = height
    this.canvas.width = width
    this.canvas.height = height
    this.auroraWaves = this._initAuroraWaves()
    this.clouds = this._initClouds()
    this._initParticles()
  }

  setCondition(conditionType) {
    this.conditionType = conditionType
    this._initParticles()
  }

  _initParticles() {
    const density = this.performanceFactor
    const count = this._getParticleCount()
    this.particles = Array.from({ length: count }, () => this._createParticle())
  }

  _getParticleCount() {
    const base = {
      rain: 200,
      thunderstorm: 180,
      snow: 120,
      clearNight: 80,
      clearDay: 0,
      clouds: 0,
      fog: 40,
    }
    const count = base[this.conditionType] || 0
    return Math.floor(count * this.performanceFactor)
  }

  _createParticle() {
    const type = this.conditionType

    if (type === 'rain' || type === 'thunderstorm') {
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        len: 15 + Math.random() * 25,
        speed: 12 + Math.random() * 18,
        opacity: 0.3 + Math.random() * 0.5,
        width: 0.5 + Math.random() * 1,
        angle: -0.1 + Math.random() * 0.2,
        splash: false,
        splashRadius: 0,
      }
    }

    if (type === 'snow') {
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: 1 + Math.random() * 3,
        speed: 0.5 + Math.random() * 1.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.01 + Math.random() * 0.02,
        opacity: 0.4 + Math.random() * 0.5,
        depth: Math.random(),
      }
    }

    if (type === 'clearNight') {
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.7,
        radius: 0.3 + Math.random() * 1.2,
        opacity: 0.2 + Math.random() * 0.8,
        twinkleSpeed: 0.005 + Math.random() * 0.015,
        twinklePhase: Math.random() * Math.PI * 2,
      }
    }

    if (type === 'fog') {
      return {
        x: Math.random() * this.width,
        y: this.height * 0.3 + Math.random() * this.height * 0.7,
        radius: 80 + Math.random() * 200,
        opacity: 0.03 + Math.random() * 0.05,
        speed: 0.1 + Math.random() * 0.3,
        direction: Math.random() > 0.5 ? 1 : -1,
      }
    }

    return {}
  }

  _initAuroraWaves() {
    return Array.from({ length: 4 }, (_, i) => ({
      y: this.height ? this.height * (0.2 + i * 0.12) : 200 + i * 80,
      amplitude: 40 + i * 20,
      frequency: 0.003 + i * 0.001,
      speed: 0.0005 + i * 0.0002,
      offset: Math.random() * Math.PI * 2,
      colors: [
        ['rgba(6, 182, 212, 0.15)', 'rgba(99, 102, 241, 0.12)', 'rgba(168, 85, 247, 0.1)'],
        ['rgba(16, 185, 129, 0.12)', 'rgba(6, 182, 212, 0.15)', 'rgba(99, 102, 241, 0.1)'],
        ['rgba(168, 85, 247, 0.1)', 'rgba(16, 185, 129, 0.12)', 'rgba(6, 182, 212, 0.08)'],
        ['rgba(99, 102, 241, 0.08)', 'rgba(168, 85, 247, 0.1)', 'rgba(236, 72, 153, 0.06)'],
      ][i],
    }))
  }

  _initClouds() {
    return Array.from({ length: Math.floor(6 * this.performanceFactor) }, (_, i) => ({
      x: Math.random() * (this.width || 800) * 1.5 - (this.width || 800) * 0.25,
      y: 50 + Math.random() * 200,
      width: 120 + Math.random() * 200,
      height: 40 + Math.random() * 60,
      speed: 0.08 + Math.random() * 0.15,
      opacity: 0.03 + Math.random() * 0.07,
      layer: Math.floor(Math.random() * 3),
    }))
  }

  // ====== DRAW METHODS ======

  _drawRain() {
    const { ctx, width, height, particles } = this
    ctx.strokeStyle = 'rgba(174, 214, 241, 0.5)'
    ctx.lineWidth = 0.8

    particles.forEach(p => {
      ctx.beginPath()
      ctx.globalAlpha = p.opacity
      ctx.strokeStyle = `rgba(174, 214, 241, ${p.opacity})`
      ctx.lineWidth = p.width
      const dx = Math.sin(p.angle) * p.len
      const dy = Math.cos(p.angle) * p.len
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x + dx * 0.3, p.y + dy)
      ctx.stroke()

      // Splash effect
      if (p.splash) {
        ctx.globalAlpha = p.opacity * (1 - p.splashRadius / 8)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.splashRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(174, 214, 241, ${p.opacity * 0.3})`
        ctx.lineWidth = 0.5
        ctx.stroke()
      }

      // Update
      p.y += p.speed
      p.x += p.angle * p.speed * 0.5

      if (p.splash) {
        p.splashRadius += 0.5
        if (p.splashRadius > 8) { p.splash = false; p.splashRadius = 0 }
      }

      if (p.y > height) {
        p.y = -p.len
        p.x = Math.random() * width
        p.splash = true
      }
      if (p.x > width + 20) p.x = -20
      if (p.x < -20) p.x = width + 20
    })
    ctx.globalAlpha = 1
  }

  _drawSnow() {
    const { ctx, width, height, particles } = this

    particles.forEach(p => {
      ctx.beginPath()
      ctx.globalAlpha = p.opacity * (0.5 + p.depth * 0.5)
      const r = p.radius * (0.5 + p.depth * 0.5)

      // Soft snow glow
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3)
      grad.addColorStop(0, `rgba(220, 240, 255, ${p.opacity})`)
      grad.addColorStop(1, 'rgba(220, 240, 255, 0)')
      ctx.fillStyle = grad
      ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2)
      ctx.fill()

      // Update
      p.wobble += p.wobbleSpeed
      p.x += Math.sin(p.wobble) * 0.5 * (1 + p.depth)
      p.y += p.speed * (0.5 + p.depth)

      if (p.y > height + 10) {
        p.y = -10
        p.x = Math.random() * width
      }
    })
    ctx.globalAlpha = 1
  }

  _drawStars() {
    const { ctx, particles, tick } = this

    particles.forEach(p => {
      p.twinklePhase += p.twinkleSpeed
      const twinkle = 0.5 + Math.sin(p.twinklePhase) * 0.5
      const opacity = p.opacity * twinkle

      ctx.beginPath()
      ctx.globalAlpha = opacity
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.globalAlpha = 1
  }

  _drawAuroraWaves() {
    const { ctx, width, height, tick } = this

    this.auroraWaves.forEach((wave, i) => {
      wave.offset += wave.speed

      for (let ci = 0; ci < wave.colors.length; ci++) {
        ctx.beginPath()
        ctx.moveTo(0, wave.y)

        for (let x = 0; x <= width; x += 3) {
          const y = wave.y
            + Math.sin(x * wave.frequency + wave.offset + ci * 0.5) * wave.amplitude
            + Math.sin(x * wave.frequency * 0.5 + wave.offset * 1.3) * (wave.amplitude * 0.4)

          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        ctx.lineTo(width, height)
        ctx.lineTo(0, height)
        ctx.closePath()
        ctx.fillStyle = wave.colors[ci]
        ctx.fill()
      }
    })
  }

  _drawClouds() {
    const { ctx, width, height } = this

    this.clouds.forEach(cloud => {
      cloud.x += cloud.speed * (cloud.layer === 0 ? 1 : cloud.layer === 1 ? 0.7 : 0.4)
      if (cloud.x > width + cloud.width) cloud.x = -cloud.width

      ctx.globalAlpha = cloud.opacity * (1 + cloud.layer * 0.3)
      ctx.fillStyle = 'rgba(200, 210, 230, 1)'

      // Draw fluffy cloud shape
      const x = cloud.x
      const y = cloud.y
      const w = cloud.width
      const h = cloud.height

      ctx.beginPath()
      ctx.ellipse(x + w * 0.3, y + h * 0.6, w * 0.3, h * 0.4, 0, 0, Math.PI * 2)
      ctx.ellipse(x + w * 0.5, y + h * 0.4, w * 0.25, h * 0.45, 0, 0, Math.PI * 2)
      ctx.ellipse(x + w * 0.7, y + h * 0.6, w * 0.28, h * 0.38, 0, 0, Math.PI * 2)
      ctx.ellipse(x + w * 0.5, y + h * 0.65, w * 0.4, h * 0.3, 0, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.globalAlpha = 1
  }

  _drawThunderstorm() {
    this._drawRain()

    // Lightning logic
    this.lightningTimer++
    if (this.lightningTimer > 80 + Math.random() * 180) {
      this.lightningActive = true
      this.lightningAlpha = 0.7
      this.lightningTimer = 0
      this._drawLightningBolt()
    }

    if (this.lightningActive) {
      this.lightningAlpha -= 0.04
      if (this.lightningAlpha <= 0) {
        this.lightningActive = false
        this.lightningAlpha = 0
      } else {
        const { ctx, width, height } = this
        ctx.globalAlpha = this.lightningAlpha * 0.3
        ctx.fillStyle = 'rgba(180, 160, 255, 1)'
        ctx.fillRect(0, 0, width, height)
        ctx.globalAlpha = 1
      }
    }
  }

  _drawLightningBolt() {
    const { ctx, width, height } = this
    const startX = width * 0.2 + Math.random() * width * 0.6
    const startY = 0

    ctx.save()
    ctx.globalAlpha = 0.9
    ctx.strokeStyle = 'rgba(220, 200, 255, 0.95)'
    ctx.lineWidth = 1.5
    ctx.shadowColor = 'rgba(180, 160, 255, 0.8)'
    ctx.shadowBlur = 15
    ctx.beginPath()
    ctx.moveTo(startX, startY)

    let x = startX
    let y = startY
    const segments = 8 + Math.floor(Math.random() * 6)

    for (let i = 0; i < segments; i++) {
      x += (Math.random() - 0.5) * 80
      y += (height * 0.5) / segments + Math.random() * 20
      ctx.lineTo(x, y)
    }
    ctx.stroke()

    // Branch
    if (Math.random() > 0.5) {
      ctx.beginPath()
      ctx.lineWidth = 0.8
      ctx.globalAlpha = 0.6
      ctx.moveTo(x - 30, y - 60)
      for (let i = 0; i < 4; i++) {
        x += (Math.random() - 0.3) * 50
        y += 40 + Math.random() * 20
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.restore()
  }

  _drawFog() {
    const { ctx, particles } = this

    particles.forEach(p => {
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius)
      grad.addColorStop(0, `rgba(180, 195, 215, ${p.opacity})`)
      grad.addColorStop(1, 'rgba(180, 195, 215, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fill()

      p.x += p.speed * p.direction
      if (p.x > this.width + p.radius) p.x = -p.radius
      if (p.x < -p.radius) p.x = this.width + p.radius
    })
  }

  draw() {
    if (!this.visible) return
    const { ctx, width, height, conditionType } = this

    ctx.clearRect(0, 0, width, height)
    this.tick++

    switch (conditionType) {
      case 'clearNight':
        this._drawStars()
        this._drawAuroraWaves()
        break
      case 'clearDay':
        // Subtle light rays
        this._drawDayRays()
        break
      case 'rain':
        this._drawRain()
        break
      case 'snow':
        this._drawSnow()
        break
      case 'thunderstorm':
        this._drawThunderstorm()
        break
      case 'clouds':
        this._drawClouds()
        break
      case 'fog':
        this._drawFog()
        break
      default:
        this._drawStars()
        this._drawAuroraWaves()
    }
  }

  _drawDayRays() {
    const { ctx, width, height, tick } = this

    ctx.save()
    const numRays = Math.floor(5 * this.performanceFactor)
    for (let i = 0; i < numRays; i++) {
      const angle = (i / numRays) * Math.PI * 0.5 + tick * 0.0003 + i * 0.4
      const rayX = width * 0.15 + Math.cos(angle) * 200
      const rayY = -50

      const grad = ctx.createLinearGradient(rayX, rayY, rayX + Math.cos(angle + 1.5) * 600, rayY + Math.sin(angle + 1.5) * 600)
      grad.addColorStop(0, 'rgba(255, 220, 100, 0.04)')
      grad.addColorStop(1, 'rgba(255, 220, 100, 0)')

      ctx.beginPath()
      ctx.moveTo(rayX, rayY)
      ctx.lineTo(rayX + Math.cos(angle + 1.4) * 600, rayY + Math.sin(angle + 1.4) * 600)
      ctx.lineTo(rayX + Math.cos(angle + 1.6) * 600, rayY + Math.sin(angle + 1.6) * 600)
      ctx.closePath()
      ctx.fillStyle = grad
      ctx.fill()
    }
    ctx.restore()
  }

  _startLoop() {
    if (this.animationId) return
    const loop = () => {
      if (!this.visible) {
        this.animationId = null
        return
      }
      this.draw()
      this.animationId = requestAnimationFrame(loop)
    }
    this.animationId = requestAnimationFrame(loop)
  }

  start(conditionType) {
    this.conditionType = conditionType
    this._initParticles()
    this._startLoop()
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
    document.removeEventListener('visibilitychange', this._handleVisibility.bind(this))
  }
}
